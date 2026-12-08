# Review

A report is a claim, not proof. Review every task, and accept none on its word.

1. Run the task's checks yourself and read only the exit status and the tail of the output.
2. Read the diff selectively. Tasks are committed when accepted, so the diff is the working tree against the last commit, plus untracked new files, minus the files the user already had uncommitted. Start with the diffstat, then read every hunk that touches a contract, a risky area (auth, data, migrations, deletes), or a file outside the task's scope. Skim routine code that follows the pattern the brief pointed to.
3. For a large diff, ask the host's cheapest subagent to list concerns with `path:line`, and verify only those.
4. Look for changes outside its file list. Someone else may own them: check the other tasks and ask the user before you undo anything.
5. Compare with the prompt: every outcome reached, nothing added, edge cases and callers handled, no test or type weakened, no stray file left behind. Check the worker's `path:line` evidence where a decision of yours rests on it.
6. Answer the worker's questions from the project. Ask the user only what the project cannot answer, and keep the other workers going.

A finding is something that breaks the goal, the checks, the rules, or a caller. Taste is not a finding. If your prompt caused the problem, correct the prompt and do not count the round.

## Next step

- **No findings:** accept it, commit it (see below), then start the tasks that were waiting for it.
- **Findings after R1 or R2:** send a fix prompt to the **same worker session** as the next round.
- **Findings after R3:** give a **stronger model** a new full prompt once. Say what the code looks like now, and what was tried and failed.
- **Findings from the stronger model:** stop that task and ask the user. Show what fails and the choices. Never finish it yourself.

A fix prompt contains only the fixes:

```text
# T1 R2: fixes

Fix only these. Keep everything else as it is.

1. `<path>`, <function>: <what is wrong>. Expected: <exact behavior>. Do: <the change, in words>.

Check: run `<exact command>` and expect <result>.
Report with the same block as before, as `=== WORKER REPORT T1 R2 ===`.
```

If two tasks show the same mistake, add it to `Watch Out` in every prompt you have not sent yet.

## Commit

Commit each accepted task, one commit per task, so only reviewed code lands. This is on by default. If the user said not to commit, leave everything uncommitted.

- Stage only the task's own files, never everything. If the task changed a file the user already had uncommitted edits in, leave that file uncommitted and tell the user.
- Parallel tasks are each committed when accepted, with their own files only.
- Use the `git-commit` skill if the host has it. Otherwise write a short conventional message. You may delegate writing the commit to the host's cheapest subagent.
- Commits only. Push, amend, and rebase stay with the user. A task from a worktree gets its normal commit in the main folder after you bring it over.
