# Handover Prompt

Write it the way a tech lead briefs a strong engineer who joins the project today. Give the goal, the contracts that other code depends on, where things live, the traps, and how to know it works. The engineer reads the code, designs the inside of the task, and writes it. The brief carries intent and contracts, and the engineer turns them into code. A brief of about 60 lines or less is the target.

The prompt stands alone in any coding agent, so it explains everything itself and needs nothing from this chat or another prompt.

Use these sections in this order, and skip any that would be empty. Wrap the whole prompt in a fence longer than any fence inside it, so it copies as one block.

````text
# T1: <task title>

You are the engineer on this task. The contracts below are fixed, and everything inside them is your design, in the style of the surrounding code. Where the code and this brief disagree, follow the code and report the difference. Where something is missing, finish what is clear and raise the rest in your report.

## Goal
<The outcome and why it matters, in a few sentences.>

## Context
<Stack and versions, project folder, how the parts connect, and where the relevant code lives, as paths and function names for the engineer to read.>

## Contracts
<Only what other tasks or callers depend on: names, signatures, and data shapes, as signatures or shapes and no bodies. Everything internal is the engineer's call.>

## Scope
- change `<path>`: <what changes>
- create `<path>`: <what it holds>
- follow `<path>`: <the pattern it shows>

These are the files for this task. Everything else stays as it is.

## Work
- <An outcome: the behavior that holds when this is done.>

<With several phases, give each a `### Phase n: <name>` heading with its outcomes and its checks. Finish and check each phase before the next one.>

## Plan first
Before you change any file, explore and reply with a plan of about 20 lines, backed by `path:line` evidence, then stop. Wait for the boss's reply in this session, and then build.

## Watch Out
- <A trap specific to this task, and the right way through it.>

## Check
- Run `<exact command>` and expect <result>.
- <Behavior to confirm, with the input and the expected output.>

Back every claim in your report with `path:line` evidence. If a check fails because of your change, fix the cause. After two tries, report it. Tests and types stay as strict as they are.

## Rules
- Work in this folder, alongside the existing uncommitted changes.
- Leave commits, pushes, new dependencies, and other agents to the boss, unless the work says otherwise.
- The project gets only the code changes. Scratch notes and test scripts belong in the OS temp folder.

## Report
When you finish or get stuck, reply with only this block, filled in, in one code block, so it can be handed back to the boss:

```text
=== WORKER REPORT T1 R1 ===
Status: done | partial | blocked
Summary: <one or two sentences>
Files:
- <path>: <what changed>
Checks:
- <command>: <pass or fail, and the last lines of output if it failed>
Differences from the prompt: <each one and why, or none>
Problems: <anything wrong, unexpected, or unfinished, or none>
Questions: <what you need answered, or none>
=== END REPORT ===
```
````

## What Makes It Work

- **Brief the work.** Your words go into understanding and decisions, and the worker turns them into code. A good prompt is a fraction of the size of the diff it produces.
- **Brief outcomes.** Work lists behavior when done, and the worker chooses the steps. Include `Plan first` only for risky work: architecture, data or migrations, auth or security, and shared interfaces. It costs the user a paste round-trip.
- **Carry the whole stretch.** A prompt with several phases saves the user trips. The worker reports each phase's checks, so the review still sees every step.
- **Point to the code.** "Validate input the way `createUser` in `src/users.ts` does" takes one line, and the worker reads the file itself.
- **State each contract once, as the choice you made,** so tasks that meet at an interface agree.
- **Make Watch Out specific to this task:** an API from an older version, a helper that already exists, a caller that also needs updating, a path alias.
- **Give real checks:** commands that exist in the project, or exactly what to look at.
- **Keep secrets at home.** The prompt goes to another provider, so name the variable and keep its value out.
