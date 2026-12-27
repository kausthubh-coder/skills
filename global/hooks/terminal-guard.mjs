#!/usr/bin/env node
// PreToolUse hook: blocks commands that open a terminal window on my screen (Start-Process
// powershell, cmd /c start, wt, open -a Terminal) and points the agent to the background runner.
// In December 2026 agents ran `Start-Process powershell -NoExit` and two admin scripts this way.
// It only reads the command itself. A window opened by a script that the command runs gets past it;
// the rule in global/skills.md covers those.
//
// Only launches of console programs are blocked. Opening an app (chrome.exe, a shortcut, a URL) is
// fine, and so is a program held in a variable, since the hook can't tell what it is.
//
// Reads the hook payload on stdin. Exit 2 blocks the call and shows stderr to the agent.
// Installed into Claude Code and Codex by scripts/link.mjs.
//
//   node global/hooks/terminal-guard.mjs --test   run the built-in cases

// The way past the hook when I ask for a real terminal window.
const OVERRIDE = "visible-terminal: user asked";

const TERMINALS = new Set(["wt", "windowsterminal", "conhost", "alacritty", "wezterm", "wezterm-gui"]);
const CONSOLE = new Set([
  "powershell", "pwsh", "cmd", "bash", "sh", "zsh", "wsl", "ssh", "node", "bun", "bunx", "deno", "npm", "npx",
  "pnpm", "yarn", "python", "python3", "py", "uv", "uvx", "cargo", "rustc", "go", "dotnet", "java", "make", "git",
  "gh", "docker", "adb", "ffmpeg", "vercel", "convex", "wrangler", "claude", "codex",
]);

// Where a command word can start: a new line, after a separator or an assignment, or as the string
// handed to another shell. A quoted mention, like rg 'Start-Process', isn't at one of these.
const AT = String.raw`(?:^|[;&|({\n=]|\\n|\$\(|-c(?:ommand)?\s+\\?["']|\b(?:cmd|command)["']?\s*:\s*["'\x60])\s*`;
const START_PROCESS = new RegExp(`${AT}(?:Start-Process|saps)(?=\\s)`, "gi");
const START = new RegExp(`${AT}(?:cmd(?:\\.exe)?\\s+//?[ck]\\s+\\\\?["']?)?start(?=\\s)`, "gi");
const WT = new RegExp(`${AT}(?:wt\\.exe\\b|wt(?=\\s*$|\\s+(?:-|new-tab|nt\\b|split-pane|sp\\b|powershell|pwsh|cmd|wsl)))`, "g");
const MAC = [
  new RegExp(`${AT}open\\s[^\\n;|]*-n?a\\s+["']?(?:Terminal|iTerm|Ghostty|Warp|kitty|Alacritty|WezTerm)\\b`, "gi"),
  new RegExp(`${AT}osascript\\b[^\\n]*\\bapp(?:lication)?\\s+\\\\?["'](?:Terminal|iTerm2?|Ghostty|Warp)\\b`, "gi"),
];
const PYTHON = /creationflags\s*=[^\n)]*CREATE_NEW_CONSOLE/;

// The words of the statement at `from`, up to a separator outside quotes.
function words(text, from) {
  const out = [];
  let word = "", quoted = false, quote = "";
  const push = () => { if (word || quoted) out.push({ text: word, quoted }); word = ""; quoted = false; };
  for (let i = from; i < text.length; i++) {
    const c = text[i];
    if (quote) { if (c === quote) quote = ""; else word += c; continue; }
    if (c === "`" && /[\r\n]/.test(text[i + 1] ?? "")) { i += text[i + 1] === "\r" ? 2 : 1; push(); continue; }
    if (c === '"' || c === "'") { quote = c; quoted = true; continue; }
    if (/[;|&\n]/.test(c)) break;
    if (/\s/.test(c)) push(); else word += c;
  }
  push();
  return out;
}

const program = (w) => w.replace(/\\+$/, "").split(/[\\/]/).pop().toLowerCase();
const bare = (w) => program(w).replace(/\.exe$/, "");
const isTerminal = (w) => TERMINALS.has(bare(w));
const isConsole = (w) => isTerminal(w) || CONSOLE.has(bare(w)) || /\.(?:cmd|bat|ps1)$/.test(program(w));

function startProcessOpens(args) {
  let file = null, hidden = false;
  for (let i = 0; i < args.length; i++) {
    const { text, quoted } = args[i];
    if (quoted || !text.startsWith("-")) { file ??= text; continue; }
    const [flag, inline] = text.toLowerCase().split(":");
    if (/^-(?:nnw|non)/.test(flag)) { hidden = true; continue; }
    if (/^-(?:pas|wai|usen|loa|lup|deb|ver?b?o)/.test(flag) && !/^-verb$/.test(flag)) continue;
    // Every other flag takes a value. A list ('a', 'b') spans words while they end or start with a comma.
    let value = inline ?? args[++i]?.text ?? "";
    while (args[i + 1] && (args[i].text.endsWith(",") || args[i + 1].text.startsWith(","))) i++;
    if (/^-f/.test(flag)) file = value;
    if (/^-win/.test(flag)) hidden = value.toLowerCase() === "hidden";
  }
  if (!file) return false;
  return isTerminal(file) || (isConsole(file) && !hidden);
}

function startOpens(args) {
  let i = 0;
  if (args[0]?.quoted && args.length > 1) i++; // the window title
  for (; i < args.length && /^\/\/?[a-z]/i.test(args[i].text) && !/^\/\/?[a-z]\//i.test(args[i].text); i++) {
    if (/^\/\/?b$/i.test(args[i].text)) return false; // same console
    if (/^\/\/?d$/i.test(args[i].text)) i++;
  }
  // In PowerShell, start is Start-Process
  if (args.slice(i).some((a) => /^-(?:FilePath|ArgumentList|WindowStyle|NoNewWindow|PassThru|Verb)$/i.test(a.text))) return startProcessOpens(args.slice(i));
  return !!args[i] && isConsole(args[i].text);
}

// True when `at` is inside a quoted string that no shell will run, like the pattern in rg 'a|start cmd'.
// Quotes are read per line, so an apostrophe in a comment only affects its own line.
function onlyText(command, at) {
  if (command[at] === "\n") return false;
  let quote = "", opened = 0;
  for (let i = command.lastIndexOf("\n", at) + 1; i < at; i++) {
    const c = command[i];
    if (quote) { if (c === quote && !(c === '"' && command[i - 1] === "\\")) quote = ""; }
    else if (c === '"' || c === "'") { quote = c; opened = i; }
  }
  return !!quote && !/(?:-c(?:ommand)?|\/\/?[ck])\s+$|\b(?:cmd|command)["']?\s*:\s*$/i.test(command.slice(0, opened));
}

export function opensTerminal(command) {
  if (typeof command !== "string" || command.includes(OVERRIDE)) return false;
  const runs = (re) => [...command.matchAll(re)].filter((m) => !onlyText(command, m.index));
  const args = (m) => words(command, m.index + m[0].length);
  return runs(START_PROCESS).some((m) => startProcessOpens(args(m)))
    || runs(START).some((m) => startOpens(args(m)))
    || runs(WT).length > 0
    || MAC.some((re) => runs(re).length > 0)
    || (PYTHON.test(command) && !/STARTUPINFO|SW_HIDE/.test(command));
}

const MESSAGE = `Blocked by terminal-guard: this opens a terminal window on the user's screen.
Run it in your own shell tool instead:
- Long or never-ending (build, tests, dev server): call it directly with run_in_background and read its output there.
- Must outlive the call: Start-Process <program> -WindowStyle Hidden -RedirectStandardOutput <log> -PassThru, and keep the PID.
- Needs admin: keep -Verb RunAs, add -WindowStyle Hidden, and have the script write to a log.
Only if the user asked in this thread to see a terminal window, add the comment "# ${OVERRIDE}" to the command.
`;

function commandOf(payload) {
  const input = payload?.tool_input ?? payload?.input ?? {};
  if (typeof input === "string") return input;
  return input.command ?? input.cmd ?? input.code ?? (Array.isArray(input.argv) ? input.argv.join(" ") : "");
}

function test() {
  const block = [
    // from real threads
    "$p = Start-Process powershell -ArgumentList '-NoExit','-NoProfile','-Command',$cmd -PassThru; Start-Sleep 10",
    "Start-Process powershell -Verb RunAs -ArgumentList @('-NoProfile','-File',\"`\"$sp\\x.ps1`\"\") -PassThru -Wait",
    // the same thing written other ways
    "$p = Start-Process -FilePath cmd -ArgumentList '/c','cargo test > t.txt 2>&1 && cargo clippy' -PassThru",
    "Start-Process -FilePath cargo -ArgumentList 'build','-p','jaal-ui' -WorkingDirectory 'C:\\x' -RedirectStandardError 'C:\\e.txt'",
    "Start-Process -WorkingDirectory C:\\src -FilePath bun -ArgumentList 'dev'", "saps pwsh", "Start-Process wt -WindowStyle Hidden",
    "Start-Process node server.js -WindowStyle Minimized", "Start-Process \"C:\\Program Files\\nodejs\\node.exe\" server.js",
    "Start-Process .\\dev.cmd", "Start-Process powershell -ArgumentList '-WindowStyle Hidden -File x.ps1'",
    "start cmd /k npm run dev", "cmd /c start powershell", "cmd //c start \"\" npm run dev", "cmd /c \"start cmd /k bun dev\"",
    "start /min cmd /c x", "start \"dev\" /d C:\\x bun dev", "start powershell -ArgumentList '-NoExit'", "wt", "wt -d . pwsh", "wt.exe new-tab",
    "powershell -Command \"Start-Process cmd\"", "powershell -Command \"cd x; Start-Process cmd\"", "# don't wait\nStart-Process cmd", "cd x && start bash", "Start-Process `\n  -FilePath node `\n  -ArgumentList 'a.js'",
    "open -a Terminal .", "open -na Ghostty", "osascript -e 'tell application \"Terminal\" to do script \"ls\"'",
    "python -c 'subprocess.Popen(x, creationflags=subprocess.CREATE_NEW_CONSOLE)'",
  ];
  const allow = [
    "Start-Process -WindowStyle Hidden -WorkingDirectory C:\\src\\jaal -FilePath bun -ArgumentList 'tools/board/board.ts','--watch' -PassThru",
    "Start-Process cargo -ArgumentList 'build','--release' -NoNewWindow -PassThru", "Start-Process powershell -Verb RunAs -Wait -WindowStyle Hidden -ArgumentList '-File x.ps1'",
    "Start-Process powershell -WindowStyle 'Hidden' -File x", "Start-Process `\n -FilePath node `\n -WindowStyle Hidden",
    "Start-Process -FilePath 'C:\\src\\out\\Release\\chrome.exe' -ArgumentList '--user-data-dir=C:\\x' -PassThru", "Start-Process $exe -WindowStyle Minimized",
    "Start-Process explorer.exe", "Start-Process \"C:\\x\\jaal Dev.lnk\"", "Start-Process 'https://github.com/'", "start https://github.com",
    "start /b node server.js", "npm start", "bun run start node", "docker start bash", "rg -n 'Start-Process powershell' .", "rg 'Start-Process' | head",
    "wt = \"C:\\x\"", "wt $D/wt/hub", "for $wt in x", "open -a \"Google Chrome\" x", "open report.html", "osascript -e 'display notification \"Terminal\"'",
    "rg -o '\"command\":\"[^\"]{0,200}(Start-Process|start cmd|cmd /c start|wt\\.exe|start powershell)[^\"]{0,160}' | sort", "rg 'foo; Start-Process cmd'",
    "node server.js", "powershell -NoProfile -File x.ps1", "cmd /c dir", "rg CREATE_NEW_CONSOLE",
    `Start-Process powershell # ${OVERRIDE}`, "",
  ];
  let fail = 0;
  for (const c of block) if (!opensTerminal(c)) { fail++; console.log("should block:", c); }
  for (const c of allow) if (opensTerminal(c)) { fail++; console.log("should allow:", c); }
  console.log(fail ? `${fail} failed` : `all ${block.length + allow.length} cases pass`);
  process.exit(fail ? 1 : 0);
}

if (process.argv.includes("--test")) test();
else {
  let raw = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (d) => (raw += d));
  process.stdin.on("end", () => {
    let payload;
    try { payload = JSON.parse(raw); } catch { process.exit(0); }
    if (opensTerminal(commandOf(payload))) {
      process.stderr.write(MESSAGE);
      process.exit(2);
    }
    process.exit(0);
  });
}
