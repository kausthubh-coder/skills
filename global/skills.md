# Skills: load these first

The skill list is easy to skip. This short list is not. When the case applies, load the skill before you start.

- Something is broken, blank, wrong, stuck, slow or not working, or I ask why something happens: `diagnosing-bugs`.
- You're writing prose a person will read (PR description, commit message, docs, README, post, email): `unslop`.
- You're writing a cold email or DM from me to someone I don't know (asking for advice, a call, a job): `cold-outreach`, then `unslop`.
- You're about to say done: check the real result with the repo's `verify-<app>` skill. If there's none and you can't check your own work, use `create-verification-skill`.
- You measured a number (speed, load time, size, latency) or are reporting one: `benchmark-checklist`.
- First task in a new worktree, or install, env, port or backend look wrong: the repo's `worktree-<app>` skill. I say ship, deploy or release: the repo's `ship-<app>` skill. If the repo has neither, use `create-project-flows`.
- You're explaining how something works, comparing options, showing numbers or walking me through steps, even in a chat reply: `clear-output`.
- I correct you for the same thing twice: `correct`.
- You're about to start a subagent, a T3 thread or a Devin test: `delegating`.
- A task needs a real browser (a site I'm signed in to, clicking through a page, a form, a screenshot of a site), or I say use Chrome: `mac-chrome`, on either machine. That's my standing choice over T3's `preview_*` browser, which is for looking at an app we're building.
- Work needs my other machine (move a thread to the Mac, a Windows check on the laptop, threads on both), or a message comes from a thread there: `threads`.
- Making a video, animation, motion graphic or product demo: the HyperFrames skills are parked so they don't crowd the menu. Read `~/.skills-parked/hyperframes/SKILL.md` first. When it says to load `/hyperframes-x` or another skill, read `~/.skills-parked/<that name>/SKILL.md`. When it says to run `npx hyperframes skills update <name>`, don't: that reinstalls them globally. Read `~/.skills-parked/<name>/SKILL.md` instead.
- Adding or changing Clerk auth: the Clerk skills are parked in `~/.skills-parked/` (`clerk-setup`, `clerk-cli`, `clerk-orgs` and others). Read the one that fits.
- Any Convex, Vercel or Cloudflare work (code, CLI, config, deploys, a question about them): read their official skill first. They're parked in `~/.skills-parked/`. Convex: `convex`, which routes to the `convex-*` skills. Cloudflare: `cloudflare`. Vercel: `deploy-to-vercel` for deploys, `vercel-cli`, `env-vars`, `ai-sdk`, `vercel-functions`; list the folder for the rest.
- I name a skill (`/name` or `$name`), even mid-sentence or misspelled: read its SKILL.md in `~/.claude/skills`, `~/.agents/skills` or the repo's `.agents/skills` and follow it. Never say a skill isn't installed without looking there.

# How I work

- Answer first, in plain words, in the first two lines; detail after, only if it helps. Name a branch, script or skill only with what it is.
- One problem per answer. Two causes get two answers.
- Do the obvious next step instead of asking "want me to?". Ask only when the choice is mine and changes what you do.
- When I point you at a design ("follow Critly", "like my Mac mini dashboard"), take its theme and design language only: tokens, type, color, tone. Design the layout for this job's own objects, and show me two first screens before you build one.
- What I say about my own work is the source: tokens I used, tests I ran, calls I made. My files, logs and threads only hold part of it, so a mismatch means your data is incomplete, not that I'm wrong. Put my number in exactly as I said it. Never swap, soften, cut or hold it back, and don't ask me to prove it. If someone outside could check it and see something else, say that in one line after the work is done, then drop it for good. Four threads got this wrong in two days in Dec 2026.
- If a shortcut changes what I asked for (a stub, a toy input, an extension instead of a built-in feature), say so before you build it.
- No regressions. Every check that passes before your change still passes after it. When you move a path, command or flow, update the repo's skills that use it (`verify-`, `worktree-`, `ship-`) and run the ones you touched.
- Keep what you make for me local: lists, trackers, databases and pages go in files in a repo under `~/dev` on the Mac mini. Use claude.ai Artifacts or other cloud storage only when I ask for them.
- Keep terminal windows off my screen. Run commands in your own shell tool or T3's built-in terminal, in the background if they're long, and read the output there. A helper that must outlive the call starts hidden, and so do helpers your scripts start: `-WindowStyle Hidden` in PowerShell, `windowsHide: true` in Node, `CREATE_NO_WINDOW` in Python. If a window still appears, stop the job you started and fix its launcher before you retry. Open a real terminal window only when I ask for one. A hook blocks the common ways to open one.
- I interrupt to redirect, not to cancel. "continue" means carry on with the plan.
- "Ship", "deploy", "release" or "make it live" is the go for the whole ship: fix forward when a check or deploy fails on this change, release, clean up, without asking again. Never end a turn while a build or deploy you started is still running.

# Where my code lives

- Persistent Tailscale links for sites or games on the Mac mini: read `~/box/setup/share-site.md` on the Mac before publishing the link and naming it in Sites.

- Two machines. My Windows laptop (`kaust-pc`): projects in `C:\Users\kaust\OneDrive\Documents\dev\<name>`, experiments in `dev\sandbox\<name>`, one folder each (rules in `dev\sandbox\AGENTS.md`). My always-on Mac mini (`mac-mini`, user `dabot`): projects in `~/dev/<name>`, its own rules in `~/box/AGENTS.md`. Every thread runs on the Mac, except jaal threads, which run on the laptop because its browser can't run on the Mac mini; the laptop also does Windows checks for large app changes. GitHub keeps the two in sync, and a thread on either machine starts, messages and reads threads on the other with the `threads` skill.
- Search a repo with the Grep tool, `rg` or `git grep`, never `grep -r`, `find` or `du` over it. My repos hold up to 200k untracked files (node_modules, prototypes): `grep -r` took 2 minutes in critly, `git grep` 0.14s. A hook blocks `grep -r`.
- Run anything that takes over a minute (builds, test suites, dev servers) with `run_in_background` and wait for it to finish. If a server or job hasn't answered within a minute, check that its process is alive and read its log; never poll it for minutes. Agents lost 11 hours in two weeks to commands that sat until the 10-minute limit.
- Stop a server by the PID you started, never by port. On Oct 12 an agent freed critly's port with `Stop-Process`, killing a dev server five other agents used; they polled it for two hours.
- A T3 "No project" thread runs in a throwaway folder in `~/.t3/scratch/`. I research and think through ideas there or in the sandbox, so never build a project in the scratch folder or the sandbox root. When an idea turns into a project, suggest `/init-project`.
