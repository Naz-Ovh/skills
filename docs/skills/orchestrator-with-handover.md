---
title: orchestrator-with-handover
summary: Makes your agent the boss of cheaper coding agents, with handover prompts you copy and paste both ways.
order: 4
---

## What it does

Your strong model becomes the boss. It reads your code, makes the decisions, and writes one prompt with everything a worker needs. You paste that prompt into any other coding agent, where a cheaper model such as Sonnet or DeepSeek builds from it.

The worker ends with a report in a copy-ready block. Paste it back, and the boss reviews the real code and gives you the next prompt.

You carry the messages. To let the agent run the workers for you, use [orchestrator](/docs/skills/orchestrator/).

## How it keeps the boss cheap

- **Scout with evidence.** When the boss cannot name the files, it sends its own cheapest subagent to find them, so you carry nothing. Answers come with `path:line` quotes, and the boss spot-checks the ones it relies on.
- **Lean briefs.** Each prompt holds the goal and the contracts that other code depends on. The worker designs the inside and writes the code.
- **Plan first for risky tasks.** For architecture, data, auth or shared interfaces, the worker sends a short plan first. This costs one extra paste, so it is used only when the risk is worth it.
- **Few trips.** Small phases travel together in one prompt, and only a phase of more than about 30 minutes of agent coding gets its own trip, so a whole job fits in about 5 to 10 pastes, fixes included.
- **Quick work done on the spot.** A one-line fix, a comment or a small tweak is simply done by the boss, with no handover at all.
- **Selective review.** The boss runs the checks, reads the diffstat, and reads closely only contracts, risky areas and files outside the task.

## Install

```sh
npx skills add https://skills.naz.ovh --skill orchestrator-with-handover
```

## When to use it

- Your worker is in another app, subscription or window
- You want a strong model to plan and a cheap one to code
- The work fits in a few prompts

## Example

```text
/orchestrator-with-handover add passkey login to the server
```

1. Copy the prompt the boss gives you.
2. Paste it into a new session of your worker.
3. Copy the worker's report, which starts with `=== WORKER REPORT`.
4. Paste it back to the boss.

## What you get back

| Reply | What to do |
| --- | --- |
| ✅ **Accepted** | Continue with the next prompt, if there is one |
| 🔁 **Needs fixes** | Paste the fix prompt into the same worker session |
| ⬆️ **Needs a stronger model** | Paste the new prompt into a new session of a stronger model |
| ❓ **Needs you** | Make the decision it describes |

A worker gets two rounds of fixes before the boss asks for a stronger model.

## Good to know

- Code changes go through the worker. Say "you can do small tweaks" to let the boss make small corrections.
- It does not trust the report. It reads the diff and runs the checks itself.
- If it cannot see the worker's files, it marks the review as unverified.
- The prompt is written to leave out secrets, but read it before pasting it into another provider.
- It tells workers to leave no notes, logs or scratch files in your project.
- Each accepted task is committed on its own, with only its files, so your own uncommitted edits stay untouched. Say "don't commit" to turn this off. Nothing is pushed.
