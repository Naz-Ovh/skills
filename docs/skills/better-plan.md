---
title: better-plan
summary: Turns a plan into a readable page where you can comment and answer questions.
order: 2
---

## What it does

Your agent writes its plan as an HTML page instead of a long chat message. You read it in a browser, comment on any part, answer its questions, and paste your feedback back to the agent.

The page is built with [ForgeDoc](https://forgedoc.naz.ovh/), which the agent runs through `npx`.

## Install

```sh
npx skills add https://skills.naz.ovh --skill better-plan
```

## When to use it

- Planning a feature or a change
- Comparing approaches before choosing one
- Writing a design doc or an RFC
- Collecting decisions from a reviewer
- Revising an earlier plan

## Example

```text
Plan how we should add two-factor login
```

The agent writes a file named like `PLAN_two-factor-login.html` and builds it. Open that file in your browser.

## Give feedback

1. Select any text to comment on it, or use Comment on a card or diagram.
2. Choose an answer for each open question. The agent marks the one it recommends.
3. Copy your feedback and paste it into the chat. It starts with `=== FB v1`.

The agent updates the same file, turns your answers into decisions, and tells you what changed and what is still open.

## Good to know

- A plan stays one file. Ask for history if you want to keep older versions.
- The normal page loads its runtime from a CDN. Ask for an offline version if the reader has no network. That file is several megabytes.
