# skills.naz.ovh

Agent skills you can install with one command.

```sh
npx skills add https://skills.naz.ovh
```

Include `https://`: the CLI treats a bare domain as a git repository.

## Skills

- [better-docs](https://github.com/naz-ovh/forgedoc/blob/main/skills/better-docs/SKILL.md): writes clear, reader-facing documentation with [ForgeDoc](https://github.com/naz-ovh/forgedoc).
- [better-plan](https://github.com/naz-ovh/forgedoc/blob/main/skills/better-plan/SKILL.md): writes a plan as a readable HTML page with [ForgeDoc](https://github.com/naz-ovh/forgedoc), where the reader can comment and answer.
- [git-commit](skills/git-commit/SKILL.md): writes a commit message and a ready-to-run `git commit` command from your diff.
- [keep-ai-hidden](skills/keep-ai-hidden/SKILL.md): keeps AI files out of Git via `.git/info/exclude`, matches your experience level without AI slop, and supports `emergency` / `restore` modes.
- [orchestrator-with-handover](skills/orchestrator-with-handover/SKILL.md): makes your agent the boss of other coding agents, with handover prompts you copy and paste both ways.
- [orchestrator](skills/orchestrator/SKILL.md): makes your agent the boss that runs, tracks and reviews other coding agents.

## Add a skill

Clone with `git clone --recurse-submodules`. Skills from ForgeDoc come from the `tools/forgedoc` submodule; edit them in that repo.

1. Create `skills/<name>/SKILL.md` with `name` and `description` in the frontmatter. `name` must match the folder.
2. Create `docs/skills/<name>.md` with `title`, `summary` and `order` in the frontmatter. This is the page people read.
3. Run `npm install` and `npm run build` to check it. A skill without a page fails the build.

## Website

The SvelteKit site is in `web/`, and the pages it shows are in `docs/`. Run `npm run dev` to work on it.

## Update ForgeDoc

```sh
git submodule update --init --remote tools/forgedoc
npm run build
```

Commit the new `tools/forgedoc` revision.

## License

[MIT](LICENSE)
