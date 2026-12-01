---
title: better-docs
summary: Writes clear documentation as a page your readers can comment on.
order: 1
---

## What it does

Your agent writes documentation for a specific reader and task, as an HTML page built with [ForgeDoc](https://forgedoc.naz.ovh/). Readers can select any text and leave a comment.

It also tells the agent to base claims on your material and code, avoid filler, and never invent commands, APIs or links.

## Install

```sh
npx skills add https://skills.naz.ovh --skill better-docs
```

## When to use it

- Guides and tutorials
- References and specifications
- Runbooks
- Architecture decision records (ADRs)
- Onboarding material
- Revising documentation you already have

## Example

```text
Write a runbook for restoring the database from a backup
```

The agent writes a file named like `DOC_database-restore.html`, checks it and builds it. Open that file in your browser.

## Give feedback

Comment on the page, then paste your feedback into the chat. The agent applies every clear comment, rebuilds the page, and asks about anything ambiguous.

## better-docs or better-plan?

Use better-docs to explain something that exists. Use [better-plan](/docs/skills/better-plan/) to propose work and get decisions.
