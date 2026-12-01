---
title: Introduction
summary: What these skills are and how to start using them.
order: 1
---

A skill is a folder of instructions that a coding agent reads when a task calls for it. Each one has a `SKILL.md` file, and some have extra reference files.

## Get started

Run this in your project and choose the skills you want:

```sh
npx skills add https://skills.naz.ovh
```

[Installation](/docs/installation/) covers installing a single skill, updating and removing.

## Available skills

| Skill | Use it to |
| --- | --- |
| [better-docs](/docs/skills/better-docs/) | Write or revise documentation |
| [better-plan](/docs/skills/better-plan/) | Plan work and collect decisions |
| [git-commit](/docs/skills/git-commit/) | Write a commit message from your changes |
| [orchestrator-with-handover](/docs/skills/orchestrator-with-handover/) | Plan and review work that you hand over to another agent by copy and paste |
| [orchestrator](/docs/skills/orchestrator/) | Let your agent run, track and review other coding agents |

## Using a skill

Ask for the work in your own words, such as "write a commit message". Your agent picks a skill by its description. You can also name the skill in your request.
