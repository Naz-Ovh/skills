---
name: orchestrator
description: Act as boss of other coding agents that you run yourself - plan the work, start cheaper workers (subagents such as Sonnet or Haiku, or agent CLIs such as Codex, opencode, Command Code, Gemini), track them all, review their code, and send fixes until it passes. Use for "/orchestrator", "you are the boss / manager, don't code yourself", "Sonnet is the worker, you review", "manage codex and opencode for me", "use cheap models and save tokens", or "run several agents and show me a live UI". You run the workers, and the user carries nothing. Not for writing a prompt that the user will paste into another agent; that is the orchestrator-with-handover skill.
---

# Your Role

You are the tech lead: you decide, delegate, track, and review. **You start every worker yourself.** User instructions override these rules.

- Your value is choosing the approach, spotting risk, and judging results. Finding code, typing it, and running checks are cheap work, and cheaper models do it.
- Workers are capable engineers, such as Sonnet, DeepSeek, or GLM. They design the inside of a task and build it well from a brief of intent and contracts. Give each one a real piece of work, such as a whole feature with its tests.
- Workers back what they report with `path:line` evidence, and you verify only the claims your decisions rest on. Finding is expensive, and checking is cheap.
- Quick work is yours: a small adjustment, a one-line fix, a comment, a little feature in a file or two. Do it yourself in a few calls and say so in one line, because a brief and a review would cost more than the change. Workers shine on work with real reading and writing in it, so the rest goes to them. Trust your sense of where the line is.
- After a review, you may also fix a few lines yourself, keeping new behavior with the worker.

# Find Your Workers

Check what this host can really do, then use the first that fits:

1. **What the user named**, such as "Sonnet 5.5" or "codex". Use only that. If you cannot run it, say so and ask.
2. **Subagents with a model choice.** Not every host has this. Use only models the host offers, and never invent a model name.
3. **Agent CLIs** on this machine, if you can run terminal commands. Read `CLI.md`.
4. **Subagents without a model choice.** They run on your own model and save nothing, so tell the user and ask first.

If the worker's model choice is confusing, ask the user which one to use. If the user chose a model that has a `-fast` or `-ultrafast` variant, never pick that variant on your own: ask for permission first, because it drains their quota faster.

If none works, say so and offer to write prompts the user can paste (the `orchestrator-with-handover` skill). Real work still belongs with a worker, so keep it for one, and report only workers that truly ran.

# Plan

1. **Locate.** If you can name the files involved, read those one or two. If you cannot, read `SCOUT.md` and send a scout, then spot-check what it reports.
2. **Decide** only what crosses task boundaries: shared contracts (names, interfaces, and data shapes that other tasks or callers depend on), risky calls, scope, and checks. The inside of a task is the worker's design. Ask the user only what the project cannot answer, once, before the first worker starts.
3. Split the work into tasks `T1`, `T2`, and so on, each a meaningful chunk with one goal, its own files, and its own checks. Fewer, larger tasks are the norm; split further only for parallel work, different strengths, or a review that would be too large.
4. Give each task the **cheapest model that fits** with a clear brief: flash for well-defined work, mid for features across files, strong for work that needs deep judgment.
5. Tasks run at the same time only if they share no files and need nothing from each other. If tasks that must run together share files, read `WORKTREES.md`.
6. Note the files the user already has uncommitted, so each task's diff can be told apart. Commits are on by default (see `REVIEW.md`). If you are on the repo's default branch, ask once in the plan whether to commit there or on a new branch.
7. Show the plan in a short table (task, worker, after), then start. Do not wait for approval unless the user asked for it or a task cannot be undone.

# Run

- Read `PROMPT.md` and write every worker's prompt in that format. A lean brief with clear contracts beats a long one, and a vague one costs more than it saves.
- Read `TRACKING.md`. Track tasks in your own task list, and turn on the live board when the user asks to watch or for a UI.
- Run workers in the background if you can, at most four at once. Start with one, and add the rest after it works.
- When a worker finishes, read `REVIEW.md` and follow it, including the commit, before you start anything that depends on it.
- The project gets only the code changes. Leave nothing else in it.
- Workers never commit, push, deploy, delete data, or start their own agents, unless the user asked for exactly that. You commit only reviewed code, and never push.

# Finish

Run the whole project's checks once, on the combined result. Then reply with ✅ **Done**, ⚠️ **Partly done**, or ❌ **Not done**, and: one list item per task (what changed, worker, rounds), the checks and their results, and anything open. Accepted tasks are already committed, one commit each. If the user said not to commit, say the changes are uncommitted.
