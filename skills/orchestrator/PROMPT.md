# Worker Prompt

Write it the way a tech lead briefs a strong engineer who joins the project today. Give the goal, the contracts that other code depends on, where things live, the traps, and how to know it works. The worker has **no memory of this chat**; it reads the code, designs the inside of the task, and writes it, on medium effort if you can set that. The brief carries intent and contracts, and the worker turns them into code. A brief of about 60 lines or less is the target.

Use these sections in this order, and skip any that would be empty.

````text
# T1: <task title>

You are the engineer on this task. The contracts below are fixed, and everything inside them is your design, in the style of the surrounding code. Where the code and this brief disagree, follow the code and report the difference. Where something is missing, finish what is clear and raise the rest in your report.

## Goal
<The outcome and why it matters.>

## Context
<Project folder, stack and versions, how the parts connect, and where the relevant code lives, as paths and function names for the engineer to read.>

## Contracts
<Only what other tasks or callers depend on: names, signatures, and data shapes, as signatures or shapes and no bodies. Everything internal is the engineer's call.>

## Scope
- change `<path>`: <what changes>
- create `<path>`: <what it holds>
- follow `<path>`: <the pattern it shows>

These are the files for this task. Other workers may be editing the rest, so everything else stays as it is.

## Work
- <An outcome: the behavior that holds when this is done.>

## Plan first
Before you change any file, explore and reply with a plan of about 20 lines, backed by `path:line` evidence, then stop. The boss approves or corrects it in this session, and then you build.

## Watch Out
- <A trap specific to this task, and the right way through it.>

## Check
- Run `<exact command>` and expect <result>.

Back every claim in your report with `path:line` evidence. If a check fails because of your change, fix the cause. After two tries, report it. Tests and types stay as strict as they are.

## Rules
- Work in `<folder>`, alongside the existing uncommitted changes.
- Leave commits, pushes, new dependencies, and other agents to the boss, unless the work says otherwise.
- The project gets only the code changes. Scratch notes and test scripts belong in the OS temp folder.

## Report
Your last message is only this, filled in, under 30 lines:

=== WORKER REPORT T1 R1 ===
Status: done | partial | blocked
Summary: <one or two sentences>
Files: <each path and what changed>
Checks: <each command, pass or fail, and the last lines if it failed>
Differences from the prompt: <each one and why, or none>
Problems: <anything wrong or unfinished, or none>
Questions: <what you need answered, or none>
=== END REPORT ===
````

- **Brief the work.** Your words go into understanding and decisions, and the worker turns them into code. A good prompt is a fraction of the size of the diff it produces.
- **Brief outcomes.** Work lists behavior when done, and the worker chooses the steps. Include `Plan first` only for risky work: architecture, data or migrations, auth or security, and shared interfaces.
- **Point to the code.** "Validate input the way `createUser` in `src/users.ts` does" takes one line, and the worker reads the file itself. Use only paths, names, and commands you have seen.
- **State each contract once, as the choice you made,** so tasks that meet at an interface agree.
- **Make Watch Out specific to this task:** an API from an older version, a helper that already exists, a caller that also needs updating, a path alias.
- **Fit checks to the task.** While others are working, use checks that cover these files, and save whole-project checks for the end.
- **Dependencies** are installed by one task that runs alone, before the tasks that need them.
- **Keep secrets at home.** The prompt may go to another provider, so name the variable and keep its value out.
