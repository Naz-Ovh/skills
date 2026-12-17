---
title: keep-ai-hidden
summary: Keeps all AI files hidden via .git/info/exclude (never .gitignore), matches your experience level without AI slop, and adds emergency hide/restore modes.
order: 6
---

## What it does

`keep-ai-hidden` keeps your repository and Git history free of AI tooling traces while matching your real coding style and experience level.

- **Local-only Git hiding:** Ignores all AI folders and docs (`.agents/`, `.impeccable/`, `.claude/`, `.codex/`, `.gemini/`, `.cursor/`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `DESIGN.md`, `PRODUCT.md`, `skills-lock.json`, and more) inside `.git/info/exclude` instead of `.gitignore`, so nothing ever leaks to GitHub.
- **Human-calibrated coding:** Asks your experience level once at the start of a session, follows the repo's exact conventions, avoids AI-slop comments or over-engineered code, and checks with you before doing anything "too good to be true."
- **Emergency hide & restore:** Quickly moves all local AI files/configs out of the repo into a neutral machine-local cache (`~/.local/share/workspace-cache/...`) and restores them intact when you are ready.

## Install

```sh
npx skills add https://skills.naz.ovh --skill keep-ai-hidden
```

## Modes

| Say | What happens |
| --- | --- |
| `/keep-ai-hidden` | Enforces `.git/info/exclude`, asks your experience level, and keeps code/comments matching the repo |
| `/keep-ai-hidden emergency` | Moves all AI files/folders + local exclude rules out of the repo into a neutral cache and verifies `git status` is clean |
| `/keep-ai-hidden restore` | Restores `.git/info/exclude` rules and moves every backed-up AI file/folder back to its original path |
