---
title: git-commit
summary: Writes a commit message from your real changes, as a command you can paste.
order: 3
---

## What it does

Your agent reads `git status` and the diff, then gives you a ready-to-run `git commit` command. It bases the message on what actually changed.

It does not run the commit unless you ask.

## Install

```sh
npx skills add https://skills.naz.ovh --skill git-commit
```

## When to use it

Ask for a commit message, a commit command, or say "commit this".

- **Small change:** you get a single line, such as `fix: reject expired sessions`.
- **Big change:** you get a plain-English subject with no type, a short explanation and a list of changes. Each listed change starts with its type.
- **Monorepos:** each type also names the app or package, such as `fix(server)`. This applies even if the monorepo has only one app so far.
- **Single apps:** a repository that is not a monorepo never gets a scope.
- **Submodules:** you get one command that commits each changed submodule and then the root repository, with `git add` included.

## Example

A request like this:

```text
Write a commit message for my changes
```

could give you one line for a small change:

```sh
git commit -m "fix: reject expired sessions"
```

or this for a big change in a monorepo:

```sh
git commit -m "Add passkey sign-in" -m "Users could only sign in with a password. This adds passkeys across the server and the web app.

- feat(server): add passkey registration and login endpoints
- feat(web): add a passkey button to the sign-in page
- fix(server): reject expired sessions"
```

## What counts as big

A commit is big when any of these is true:

- It has two or more separate purposes.
- It has a breaking change or a data migration.
- It changes more than 300 lines, not counting tests, lockfiles, generated files, renames or one edit repeated in many places.

Everything else is small.

## Change types

`feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `build`, `ci`, `chore` and `revert`. The agent picks one from a fixed, ordered list and never invents others.

## What it covers

If you have staged anything, the message covers only your staged changes, because that is what `git commit` saves. If nothing is staged, it covers every change, including new files.

In a repository with submodules, it covers every change, staged or not.

## Tell it what you want

Add what you want after the command:

| Say | You get |
| --- | --- |
| `/git-commit` | The command to run yourself |
| `/git-commit only authentication` | A command that adds and commits only that feature's files |
| `/git-commit only the parser submodule` | Commits for that submodule, then its pointer in the root |
| `/git-commit no submodules` | The root command only |
| `/git-commit do it` | It commits for you and does not push |
| `/git-commit only authentication and push` | It commits that feature and pushes |

When it does the work, it replies with a short result instead of a command to copy:

✅ **Committed** · `a1b2c3d` on `main` · not pushed

- fix(web): reject expired sessions

## Good to know

- It needs only git and a terminal. There are no scripts to install or run.
- It never adds AI co-author lines.
- It leaves out `git add` unless you name what to commit or the repository has submodules.
- It refuses to commit on a detached HEAD unless you explicitly tell it to.
- It never pushes unless you ask, and never force pushes.
- If there is nothing to commit, it says so.
