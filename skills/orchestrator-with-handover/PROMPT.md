# Handover Prompt

Write it the way a tech lead briefs a strong engineer who joins the project today. Give the goal, the decisions already made, where things live, the traps, and how to know it works. The engineer reads the code and writes it. A short sketch is welcome when it shows a shape faster than words, such as an interface, a data format, or one tricky line.

The prompt stands alone in any coding agent, so it explains everything itself and needs nothing from this chat or another prompt.

Use these sections in this order, and skip any that would be empty. Wrap the whole prompt in a fence longer than any fence inside it, so it copies as one block.

````text
# T1: <task title>

You are the engineer on this task. The design decisions below are made, so build within them, in the style of the surrounding code. Where the code and this brief disagree, or a decision is missing, finish what is clear and raise the rest in your report.

## Goal
<The outcome and why it matters, in a few sentences.>

## Context
<Stack and versions, project folder, how the parts connect, and where the relevant code lives, as paths and function names for the engineer to read.>

## Decisions
<The calls already made: design, names and interfaces that other code depends on, error handling, edge cases, and what stays as it is. Add a short sketch where it is clearer than prose.>

## Scope
- change `<path>`: <what changes>
- create `<path>`: <what it holds>
- follow `<path>`: <the pattern it shows>

These are the files for this task. Everything else stays as it is.

## Work
1. <A meaningful part of the job and the behavior it must have when done.>

## Watch Out
- <A trap specific to this task, and the right way through it.>

## Check
- Run `<exact command>` and expect <result>.
- <Behavior to confirm, with the input and the expected output.>

If a check fails because of your change, fix the cause. After two tries, report it. Tests and types stay as strict as they are.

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
- **Point to the code.** "Validate input the way `createUser` in `src/users.ts` does" takes one line, and the worker reads the file itself.
- **State each call once, as the choice you made,** so the worker builds and does not have to weigh options.
- **Make Watch Out specific to this task:** an API from an older version, a helper that already exists, a caller that also needs updating, a path alias.
- **Give real checks:** commands that exist in the project, or exactly what to look at.
- **Keep secrets at home.** The prompt goes to another provider, so name the variable and keep its value out.
