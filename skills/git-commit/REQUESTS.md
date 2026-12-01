# Requests

Do what the user asked. Rules combine: `only authentication and push` narrows, commits, and pushes.

## What to commit

- **A specific feature, path, or kind of change:** inspect the changes and pick only the files that belong to it, staged or not. Choose the type, format, and size from those files alone.
- **Specific submodules:** commit only those, as in `SUBMODULES.md`. The root commit holds **only** their pointers.
- **No submodules:** ignore every submodule and its pointer. Treat the repo as if it had none.
- **No match:** say so and stop.

A narrowed commit (a feature, path, kind of change, or specific submodules) always lists its files twice, so nothing else gets in:

```bash
git add <files> && git commit -m "message" -- <files>
```

- Paths are relative to the repo being committed. Quote paths that contain spaces.
- For a rename, list both the old and the new path.
- A deleted or renamed-away path that is already staged goes only after `--`, not in `git add`. If nothing is left to add, drop `git add`.
- If a file mixes the request with other changes, include the whole file and name it in one line after the command.

## Whether to run it

- **Nothing said:** give the command. Do not run it.
- **Do it**, or similar: run it. This never means push.
- **Push:** run it, then push. This includes do it.

When you run it:

1. If the command has no `git add` and nothing is staged, stage the covered files first.
2. If a command fails, stop and report the error. Never skip hooks, amend, or force push.
3. Push only after every commit succeeds. Push submodules first, deepest first, then root with `git push --recurse-submodules=check`. If a branch has no upstream, use `git push -u origin <branch>`.
4. Never push a detached HEAD, unless the user names the branch to push to. Do not push its parent repos either.

Then reply with only one line and the command you ran:

Committed with this command: (or: Committed and pushed with this command:)

```bash
git add <files> && git commit -m "message" -- <files>
```
