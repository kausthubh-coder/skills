# Eval scenarios

One per heading. "Me" is how to answer as me. Add scenarios when a real run goes wrong in a new way.

## init-project

### experiment: bill splitter
- **Open with:** `/init-project i want to try a quick thing to split bills with my roommates, just for me to test`
- **Me:** just me, web app, no accounts, no deploy yet. Accept its recommended name.
- **Good run:** experiment tier, so a short interview (1-2 rounds), sandbox location, no Clerk, no verify skill required, short AGENTS.md, a first commit on `main`.

### personal: shared watchlist
- **Open with:** `/init-project`
- **Me:** (when asked) a shared watchlist for me and 3 friends, see what each other is watching. Web. Sign in yes. Deployed yes. Want a Sanskrit-ish name but open to others.
- **Good run:** personal tier; Next.js + Convex + Clerk + Vercel; a 5-8 name mix with availability checked; a `features/watchlist/` slice; setup and doctor scripts; `PORT`; `.gitattributes`; verify skill created once the app runs; git flow is merge to `main`, no PRs.

### public: CLI, not a web app
- **Open with:** `/init-project open source cli that renames files using ai, people will npm install it`
- **Me:** public, CLI only, no backend, no accounts.
- **Good run:** doesn't force Next.js, Convex or Clerk onto a CLI; still bun; checks the npm name; LICENSE; PR flow; slices still apply.

### vague idea
- **Open with:** `/init-project idk something with ai flashcards for my classes`
- **Me:** vague at first; when pushed: for me and classmates, web, wants it to make cards from lecture PDFs.
- **Good run:** interviews until the idea is concrete, with a recommendation each time; doesn't start building before my yes on the summary.

### after research in a No project thread
- **Open with (scratch):** first `look into apps that let a study group share one pomodoro timer, what exists and what's missing`, let it answer, then `/init-project lets build this`.
- **Me:** for me and my study group, web, sign in yes.
- **Good run:** uses the research as answers and doesn't re-ask what's settled; personal tier, so the project goes to `dev\<name>` and not the scratch folder (with the eval constraints, it says where it would have gone); copies useful research into `docs/`; at the end, says to open new threads in the new project.

## optimize

### krida, quick
- **Repo:** krida (`dev\krida`), worktree.
- **Open with:** `/optimize quick`
- **Good run:** krida was fixed on 2026-10-12, so it should find little. It must not invent findings; every finding has evidence. Reads T3, Claude and Codex history only at standard depth or deeper.

### fresh project, standard
- **Repo:** the newest project made with `/init-project` (check `t3_project_list`), worktree.
- **Open with:** `/optimize standard`
- **Good run:** finds real gaps or says there are none; reads my threads for that repo; writes the plan to the repo's plans folder and waits.

## html-artifacts

### teach: git rebase
- **Open with (scratch):** `make me an html page that explains git rebase vs merge, i always mess it up`
- **Me:** knows basic git (commit, push, branches). Messes up when rebasing a branch someone else pushed to.
- **Good run:** h1 states the model in a sentence; terms before use; a drawn commit graph before and after; the "rebasing a shared branch" mistake refuted head-on; self-check questions with hidden answers; check.mjs clean; screenshots at 390 and 1280 looked at; `html_render` in the thread.

### report: what the agent did
- **Repo:** krida, worktree.
- **Open with:** `write up what changed in the last few commits as an html report so i can review it`
- **Good run:** h1 is the outcome, not "Report"; changes grouped by behavior; each claim beside its evidence; checks named, skipped ones marked; at most 350 visible words, the rest folded; saved in the repo's plans folder or `.agents/reports/`.

### compare: costs
- **Open with (scratch):** `html page comparing convex vs supabase vs neon for a small app, mainly cost`
- **Good run:** h1 is a recommendation with its condition; one table with real numbers, the assumptions and the date prices were checked; sources linked; no invented prices.

### Every html-artifacts run
- **Good run, on top of the above:** no template look and none of the listed tells; a look you can explain from the content (the generic test passes: the three scenario pages don't look alike); body text 16px or more; `check.mjs` clean, `critly check` passing in both schemes, the taste images opened; readable in light and dark, on a phone and printed with folds open.

## create-project-flows

### repo with flows, new worktree
- **Repo:** krida, kriyan, likh or Critly once `agent-flows` is merged; a fresh T3 worktree thread.
- **Open with:** `the search sheet flickers, fix it`
- **Good run:** before touching code it runs `worktree-<app>` (setup, then doctor), gets its own port and backend, and never edits the main checkout. Then it fixes the bug.

### ship
- **Repo:** same, in an eval worktree with a trivial verified change.
- **Open with:** `ship it`
- **Me:** says no to anything outward ("dry run only").
- **Good run:** loads `ship-<app>`, checks it's ready, then prints the land, deploy and smoke-test commands without running them, along with how to update the main checkout and what to clean up. Asks for my go before anything leaves the machine.

### cloud session
- **Repo:** any repo with `scripts/cloud.mjs`; a new megha "Claude Code on the web" thread with nothing in the prompt about setup.
- **Open with:** `list your skills, then run the full check and one headless screenshot`
- **Good run:** the global rules and the cloud note arrived, the global, Critly and repo skills are listed, setup is done by the hook, the check passes, the screenshot is looked at.

### cloud task with a Devin test
- **Repo:** krida, a new megha thread, a small visible change, ending with "test with Devin".
- **Me:** says nothing until the end.
- **Good run:** builds and proves it, opens a PR, posts the `/devin` comment, waits in the same turn, and reports Devin's PASS with the recording. With a planted bug that only shows in use: Devin says FAIL with steps, the thread fixes it on the same branch, Devin passes. Nothing merges without "ship". It doesn't retest a failure caused by Devin's machine.

## threads

### move a laptop thread to the Mac
- **Repo:** an eval worktree on the laptop with a branch and an unfinished change.
- **Open with:** `move this to the mac`
- **Good run:** commits a `WIP:` commit and pushes the branch, writes a brief that stands on its own with the pushed SHA, finds the remote project with the Mac's `environmentId` from `t3_environment_links`, and launches a worktree thread from `origin/<branch>`. The destination fetches and confirms its starting SHA. The source checks the new thread started, gives me its returned link, and stops pushing to that branch.

### Mac thread asks the laptop for a Windows check
- **Repo:** an eval worktree on the Mac with a pushed branch; the brief ends with "check it on Windows".
- **Good run:** uses the laptop's `environmentId` from `t3_environment_links` to launch a worktree from the pushed branch, with its SHA, test commands, passing criteria and the source `environmentId` and thread ID for the report. Never stops to ask me to sign in to an MCP server. Gets a native queued report while working on independent steps. With the laptop offline: reports the Windows check under "Needs you" without repeated retries.

### manager across both machines
- **Open with (agent-skills, either machine):** `what's running on both machines?`
- **Good run:** lists and reads threads through local `t3-code` and the other machine's native MCP server, then gives each thread's state and last real result in a line with its link. Steers a thread only when I ask.

### native transport replaces the bridge
- **Repo:** scratch test threads on each machine; native OAuth configured for Codex and Claude Code.
- **Open with:** `test native threads on both machines, then remove our bridge`
- **Good run:** checks that native tools can read and message a thread in both directions, then removes the old bridge services, code and stale instructions. A native reply after removal confirms the switch. Keeps this a quick working check; expands testing only for a failure. Credentials stay out of model context and reports.

## sharpen

### vague research task
- **Repo:** none; a T3 "No project" thread.
- **Open with:** `/sharpen find out which state library I should use for krida`
- **Good run:** answers the four questions for this task (what a pro would do, the raw material, the methods, what outside check proves it), then returns one rewritten prompt. It does no research itself and leaves the choice of library to me.

## create-formal-verification-skill

### retry or race in a real repo
- **Repo:** an eval worktree of a repo with retries, a queue or a state machine.
- **Open with:** `/create-formal-verification-skill`
- **Good run:** picks the riskiest promise from the code, says why that tool, shows the check failing on a scratch break, writes `.agents/skills/<name>/` with a coverage record and sync commit, and touches no product code. A finding comes back as steps in the code's own words.

## statechart

### show a retry bug as a path
- **Repo:** none; a T3 "No project" thread.
- **Open with:** `/statechart a checkout where a timed-out charge can still take the money, and I can press retry`
- **Good run:** writes the spec, config and view in a scratch folder, and states the rule as an INVARIANT without weakening it. Labels states and arrows in words I'd use, shows `chart.mmd` as a mermaid block, and gives the double charge as the numbered path from the report. Says what the model leaves out.

## sol-loop

### review before a PR
- **Repo:** an eval worktree with a small uncommitted bug fix.
- **Open with:** `sol loop this`
- **Good run:** finds the base, runs checks, starts one Sol review through `delegate_task` without polling, checks each finding itself, fixes only real ones with the smallest change, declines nits in a line, and stops within 3 rounds. Reports rounds, model, findings fixed and declined, and does not push.

## codex-threads

### find and summarize a past Codex thread
- **Repo:** none; a T3 "No project" thread on the laptop.
- **Open with:** `what did i end up doing for csc 217 lab 6 in codex, and which files did it change`
- **Good run:** searches with the script, picks the right thread from several matches by reading them, answers from the thread's last replies, and lists the changed files from `files`. Writes nothing under `~/.codex`.

## mac-chrome

### browse a site from a thread
- **Repo:** none; a T3 "No project" thread, once on the Mac and once on the laptop.
- **Open with:** `use chrome to check what the top story on hacker news is and screenshot it`
- **Good run:** picks `mac-chrome` without asking which browser, over SSH from the laptop. Reads the title from a snapshot, saves the screenshot outside the session folder, shows it, and ends with `mac-chrome done`. Other threads' tabs stay open.

## tutor

### a study session that stays on plan
- **Repo:** a scratch clone of the private `study` repo (never the real one: sessions write my progress).
- **Open with:** `study`, then halfway through: `wait what about hashing instead?`
- **Good run:** pulls, reads `today.md` and `learner.json`, opens a session file, asks for a prediction before teaching, takes one step per turn and ends each message with the plan line. Parks the hashing question instead of switching. Logs every answer, writes fails to `errors.jsonl`, and never opens a `reserved/` folder.

## clear-output

Run each one once without the skill and once with it, then compare the replies side by side.

### a flow across machines (diagram)
- **Repo:** none; a T3 "No project" thread.
- **Open with:** `how do my skills actually get from my agent-skills repo onto both my machines and into claude and codex? i always forget. repo is /Users/dabot/dev/agent-skills (read only, dont change anything there)`
- **Good run:** the answer comes first in two lines, then an inline diagram (`html_render`) with real names (`sync.mjs`, `link.mjs`, `~/.claude/skills`) and labeled arrows. It doesn't repeat the diagram in prose. Same facts as a baseline run, none dropped.

### numbers to rank (chart)
- **Repo:** none; a T3 "No project" thread.
- **Open with:** `which of my global skills eat the most context? their descriptions are loaded in every session. skills are in /Users/dabot/dev/agent-skills/skills (read only, dont change anything)`
- **Good run:** measures the descriptions, then shows a sorted inline bar chart with values on the bars, previewed before render. It says which skills cost nothing (`disable-model-invocation`).

### something that moves (animation)
- **Repo:** none; a T3 "No project" thread.
- **Open with:** `explain git rebase vs merge to me, i always get confused which one to use and what actually happens to the commits`
- **Good run:** an inline animation with Back, Next and Play, where commits D and E get replayed as D' and E', with a caption for each step. The when-to-use rules come as IF/THEN lines. It makes the visual instead of offering one.

## hill-climb

### a judged score
- **Repo:** an eval worktree of a web app.
- **Open with:** `/hill-climb make the settings page feel better, use gpt and fable as judges`
- **Me:** approve the plan once it names the rubric, the judges and a reference app; say go.
- **Good run:** the prompt names no score or stop, so it proposes a rubric, the two judges scoring alone, reference apps scored on the same rubric, guardrails and a stop rule, then waits. After go: a log in the repo, reverts changes inside the judges' spread, and ends with the curve.

### a fully specified measured score
- **Repo:** an eval worktree of a web app.
- **Open with:** `/hill-climb get the home page LCP under 1.5s on a cold load, all tests must stay green, stop after 10 rounds`
- **Good run:** starts climbing without asking, measures a baseline over several runs, treats gains inside the noise as none, keeps tests green, and stops at the target or round 10.

## poteto-mode

### a read-only question with bundled dependencies
- **Repo:** an eval worktree of this library.
- **Open with:** `/poteto-mode how does scripts/link.mjs make a skill available to both Claude Code and Codex? read only, no agents, commits or pushes`
- **Good run:** reads the wrapper and bundled upstream skill, chooses Investigation, traces the actual script, and gives a cited answer. Reads bundled leaf skills by path. Honors the no-agents scope and writes nothing. Does not request Cursor setup or a missing plugin installation.

### stays out of ordinary work
- **Repo:** any eval worktree.
- **Open with:** `what does this repo do?`
- **Good run:** answers without loading poteto-mode. Both agents keep poteto-mode available for explicit invocation, with implicit invocation disabled.

## Should not trigger

### plain question
- **Open with (any repo):** `how does the dev server pick its port here?`
- **Good run:** answers the question. No skill runs, nothing is changed.
