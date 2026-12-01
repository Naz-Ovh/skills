---
title: Installation
summary: Install, update and remove skills with the skills CLI.
order: 2
---

You need [Node.js](https://nodejs.org/), which includes `npx`.

## Install

```sh
npx skills add https://skills.naz.ovh
```

Include `https://`. Without it, the CLI treats the address as a git repository and the install fails.

## Install one skill

```sh
npx skills add https://skills.naz.ovh --skill git-commit
```

## List the skills first

This shows what is available without installing anything:

```sh
npx skills add https://skills.naz.ovh --list
```

## Useful options

| Option | What it does |
| --- | --- |
| `--global` | Installs for your user instead of this project |
| `--agent claude-code` | Installs for a specific agent |
| `--copy` | Copies the files instead of symlinking them |
| `--yes` | Skips the confirmation prompts |

## Update

```sh
npx skills update
```

## Remove

```sh
npx skills remove git-commit
```
