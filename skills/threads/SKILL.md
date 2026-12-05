---
name: threads
description: Start, steer and read T3 threads on my laptop or Mac mini from either machine. Use to move a thread to the Mac, get a Windows check from the laptop, manage threads on both, or answer a message from the other machine.
---

# Threads across my laptop and Mac mini

The two machines are linked both ways in T3 (Settings → Environments), with full access. Reach the other machine through that link: call the local `t3-code` tools and pass the other machine's `environmentId`. The link needs no sign-in.

1. Call `t3_environment_links`. The entry labelled `dabot's Mac mini` or `kausthubh-g14` is the other machine; take its `environmentId`. With `status: "reachable"`, go on.
2. Pass that `environmentId` to `t3_project_list`, `t3_thread_list`, `t3_thread_read`, `t3_thread_send` and `t3_thread_launch`. A project or thread ID belongs to its environment; look up the destination project there rather than reusing the source project ID. Read a thread before steering it. Use `mode: "queue"` for a new turn, and `mode: "steer"` only for an intended mid-turn change.

Done when a call with the `environmentId` returns the other machine's projects or threads.

## Which machine a thread runs on

Every new thread runs on the Mac mini, wherever you start it from. The one exception is jaal (the browser): its window can't run on the headless Mac mini, so jaal threads run on the laptop, in the laptop's `jaal` project (`C:\src\jaal`). Pass the matching `environmentId` to `t3_thread_launch` and pick that machine's copy of the project.

For a task that reports back, include the source machine's `environmentId`, the thread ID and its link in the brief. Tell the target to send its final report with `t3_thread_send`, that `environmentId` and `mode: "queue"`. Sending and replying need explicit instructions; T3 does not copy this conversation into a new thread. For an independent handoff, leave out the return task.

Use native bounded waits when needed and follow the tool's `next`. A completion wake replaces polling. Keep working on independent steps while another machine runs.

## Move this thread to the other machine

1. Commit what the new thread needs on this branch (plans, notes, unfinished work as a `WIP:` commit) and push. On `main`, make a branch first. This push isn't a ship.
2. Write a self-contained brief: the goal in my words and what I first asked; what's done, the pushed SHA and PRs; what's left; my decisions and your stated defaults; the files to read first.
3. Find the Mac project with `t3_project_list` and the Mac's `environmentId`. Launch there with `workspaceStrategy: {type: "worktree", baseRef: "origin/<branch>", branch: "<branch>"}`. The target must fetch origin and confirm its starting commit matches the pushed SHA before editing.
4. Read the destination thread to confirm it started. Give me its returned link. From then on, the Mac thread owns pushes to that branch.

To move this exact thread rather than start a new one, `t3_thread_handoff` does it in one call.

## A Mac thread needs Windows

The laptop does Windows checks for large app changes, or when I ask. Push the branch, find the laptop project with the laptop's `environmentId`, and launch a test thread with `workspaceStrategy: {type: "worktree", baseRef: "origin/<branch>"}`. Give it the pushed SHA, what to run, what passing looks like, and the source `environmentId` and thread ID for its report. It must fetch origin, check the starting SHA, and leave pushes and merges to the source thread. Keep working on independent steps.

## Manage threads on both machines

List projects and relevant threads on each machine: once without `environmentId` for this one, once with it for the other. Read the latest messages before reporting state. Give each thread's state and last real result in one line, using its returned link. Message a working thread only to change its course.

## A message from the other machine

Read the named thread with the other machine's `environmentId`. Do the requested work if it is in scope, and send the answer with `t3_thread_send` and that `environmentId`. A final report needs no answer.

## When it fails

- Other machine not in `t3_environment_links`, or the link expired: call `t3_environment_link` with a hint such as "Mac mini" or "laptop". I approve it in the T3 app.
- Link `unreachable`: check Tailscale once. If the laptop is asleep or offline, report the Windows check under "Needs you" and continue independent work. A timeout alone does not prove it is asleep.
- Missing project: check the destination's registered projects and checkout paths. Repository names can differ from folder names.
- An MCP server named `t3-laptop` or `t3-mac` asking for sign-in is the retired route; the link replaces it. Use the steps above.
