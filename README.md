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

## Add a skill

Clone with `git clone --recurse-submodules`. Skills from ForgeDoc come from the `tools/forgedoc` submodule; edit them in that repo.

1. Create `skills/<name>/SKILL.md` with `name` and `description` in the frontmatter. `name` must match the folder.
2. Create `docs/skills/<name>.md` with `title`, `summary` and `order` in the frontmatter. This is the page people read.
3. Run `npm install` and `npm run build` to check it. A skill without a page fails the build.
4. Push your changes, then follow the release steps below.

## Release

With GitHub Pages set to **GitHub Actions**, push a version tag from the commit
you want to publish:

```sh
git tag -a v0.1.0-beta -m "v0.1.0-beta"
git push origin v0.1.0-beta
```

The workflow builds the site, publishes a GitHub release with generated notes,
and deploys to Pages. Tags with a prerelease suffix such as `-beta` are marked
as prereleases.

## Website

The SvelteKit site is in `web/`, and the pages it shows are in `docs/`. Run `npm run dev` to work on it.

## Update ForgeDoc

```sh
git submodule update --init --remote tools/forgedoc
npm run build
```

Commit the new `tools/forgedoc` revision, then push a new version tag to release it.

## License

[MIT](LICENSE)
