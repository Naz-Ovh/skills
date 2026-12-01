---
title: git-commit
summary: Writes a commit message from your real changes, as a command you can paste.
order: 3
---

## What it does

Your agent reads `git status` and the diff, then gives you a ready-to-run `git commit` command. It bases the message on what actually changed, including new files.

It does not stage files, and it does not run the commit unless you ask.

## Install

```sh
npx skills add https://skills.naz.ovh --skill git-commit
```

## When to use it

Ask for a commit message, a commit command, or say "commit this".

- **One intent:** you get a single line, such as `fix(auth): reject expired sessions`.
- **Several changes:** you get a plain-English subject, a short explanation and a list of changes.
- **Monorepos:** each listed change names the app or package it belongs to.
- **Submodules:** each changed submodule gets its own command, followed by the root repository.

## Example

A request like this:

```text
Write a commit message for my changes
```

could give you:

```sh
git commit -m "fix(auth): reject expired sessions"
```

## Limit what it covers

By default it covers every change, staged or not. Name a path or a kind of change to narrow it:

```text
Write a commit message for src/product only
```

## Good to know

- It never adds AI co-author lines.
- It does not write a `git add` command. Stage your files before you run the commit.
- If there is nothing to commit, it says so.
