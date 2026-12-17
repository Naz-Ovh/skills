---
title: orchestrator
summary: Makes your agent the boss that runs, tracks and reviews cheaper coding agents.
order: 5
---

## What it does

Your strong model becomes the boss. It plans the work, starts cheaper workers, keeps track of all of them, reviews their code and sends fixes back.

You don't copy or paste anything. To carry the prompts yourself, use [orchestrator-with-handover](/docs/skills/orchestrator-with-handover/).

## How it keeps the boss cheap

- **Scout with evidence.** When the boss cannot name the files, the cheapest subagent finds them and answers with `path:line` quotes. The boss spot-checks only the claims its decisions rest on.
- **Lean briefs.** The boss decides the contracts that tasks share, such as names and data shapes, and the worker designs the inside and writes the code.
- **Plan first for risky tasks.** For architecture, data, auth or shared interfaces, the worker sends a short plan and waits for approval before building.
- **Selective review.** The boss runs the checks, reads the diffstat, and reads closely only contracts, risky areas and files outside the task.

## Install

```sh
npx skills add https://skills.naz.ovh --skill orchestrator
```

## When to use it

- The work has many steps
- You want a cheap model to code and a strong one to review
- You want several agents working at the same time

Give it a quick fix, a comment or a small tweak, and the boss simply does it itself, since briefing a worker would cost more.

## Example

| Say | You get |
| --- | --- |
| `/orchestrator add passkey login` | The boss picks workers and runs them |
| `/orchestrator Sonnet 5.5 is the worker, small tweaks are fine` | Sonnet codes, and the boss may make small corrections |
| `/orchestrator use codex and opencode` | The boss runs only those two |
| `/orchestrator and show me a live UI` | The same, with a board you can watch |

## What your agent needs

Not every coding agent can choose a model for its subagents. The boss checks what yours can do and uses the first that works:

1. The workers you named
2. Subagents with a model choice
3. Coding agents installed on your machine, such as Codex, opencode or Command Code
4. Subagents on the same model, only after asking you, because they save nothing

If none works, it tells you and offers prompts you can paste.

## Live board

Ask for a UI, at the start or in the middle of a run, and the boss opens a small page that shows every worker, what it is doing and for how long. It updates by itself, with no server and nothing to install. Without that request, it tracks the run in its own task list and writes no status file.

## Where its files go

Your project gets only the code changes. When a run needs files, such as worker prompts and logs, worktrees, or the board, they go in an `orchestrator` folder in your app data:

| System | Folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\orchestrator` |
| macOS | `~/Library/Application Support/orchestrator` |
| Linux | `~/.local/state/orchestrator`, or under `$XDG_STATE_HOME` if you set it |

If it cannot write there, it uses your system's temp folder. The next run in the same project removes finished runs, unless one still holds a worktree.

## When a review fails

1. The same worker gets up to two rounds of exact fixes.
2. A stronger model tries once.
3. The boss stops that task and asks you.

## Good to know

- Code changes go through workers. Say "you can do small tweaks" to let the boss make small corrections.
- If the worker's model choice is confusing, the boss asks which one to use. If you chose a model that has a `-fast` or `-ultrafast` variant, the boss asks for permission before using that variant, since it drains your quota faster.
- Workers share your folder when their files do not overlap. They get separate git worktrees when they must run together on the same files.
- Workers get the least access that finishes the task. The boss does not turn off a sandbox unless you say so.
- Agent CLIs use your own accounts and quota, and send code to their providers.
- Each accepted task is committed on its own, with only its files, so your own uncommitted edits stay untouched. Say "don't commit" to turn this off. Nothing is pushed.
