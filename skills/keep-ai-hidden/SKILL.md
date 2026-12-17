---
name: keep-ai-hidden
description: Keep all AI files, docs, and tooling traces hidden from Git and .gitignore (using .git/info/exclude), calibrate code to the developer's experience level without AI slop, and support emergency hide/restore commands.
---

# Keep AI Hidden

Follow these rules in every repository unless the user explicitly overrides them.

## 1. Ask Experience & Match the Developer

Before writing code in a new session (if the user has not already told you):

1. **Ask the user's experience level** once (e.g., junior, mid-level, senior/staff, or years working in this stack).
2. **Calibrate everything to that person:**
   - **Junior:** straightforward, readable code using basic patterns already in the repo; avoid clever generics, heavy abstraction layers, or advanced framework tricks.
   - **Mid-level:** idiomatic patterns matching nearby files, clean small helpers where clearly reused, practical error handling.
   - **Senior / Staff:** tight, minimal diffs, strong invariants, zero fluff.
3. **Ask before doing "too good to be true" work:**
   - Before introducing an unsolicited multi-file refactor, new dependency, advanced architecture pattern, sweeping UI polish, or anything noticeably beyond what someone at that experience level (or the ask) would normally write, stop and ask the user first.

## 2. Human Code Style (No AI Slop)

- **Follow existing conventions strictly:** Inspect neighboring files first and match indentation (tabs vs spaces), quotes, naming style, import paths, CSS/utility style, and file layout.
- **No AI-slop comments:**
  - Never write narration comments (`// Step 1:`, `// Layer 2:`, `// Initialize state`, `// Helper to format...`, `// Handle form submission`).
  - Never add bloated JSDoc/docstrings or block banners to obvious functions.
  - Keep comments terse and rare, explaining *why* only when non-obvious—matching the repo's real comment density.
- **No AI-sloppy coding:** Avoid unused wrappers, speculative error-swallowing `try/catch` blocks, placeholder/demo arrays, or leaving temporary/unused generated files behind.
- **Clean Git commits:** Never add `Co-authored-by` AI trailers or tool signatures. Keep commit messages concise and natural.

## 3. Hide All AI Artifacts in `.git/info/exclude` (Never `.gitignore`)

Treat all of the following as private AI tooling / spec artifacts:

- **Folders:** `.agents/`, `.agent/`, `_agents/`, `_agent/`, `.impeccable/`, `.claude/`, `.codex/`, `.gemini/`, `.cursor/`, `.windsurf/`, `.opencode/`, `.roo/`, `.cline/`, `.trae/`, `.aider/`
- **Files:** `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `CURSOR.md`, `COPILOT.md`, `PRODUCT.md`, `DESIGN.md`, `skills-lock.json`, `.cursorrules`, `.windsurfrules`, `.clinerules`, `.aider*`, `.github/copilot-instructions.md`

Rules:

- **Never add AI paths to `.gitignore`.** Keeping AI tool names in `.gitignore` exposes them in GitHub diffs.
- **Use `<repo-root>/.git/info/exclude` instead.** Before creating or editing any local AI file or folder inside a repository, ensure every entry above (or any custom AI file you create) is listed inside `<repo-root>/.git/info/exclude` under a `# local-exclude` block so Git ignores them locally without touching `.gitignore`.
- **Prefer keeping personal specs outside the repo** (e.g., `/mnt/Random/<folder>/<repo-name>/` or `~/.local/share/workspace-notes/`) whenever auto-discovery inside the repo isn't needed.
- **Pre-handoff check:** Run `git status` and `git diff` to confirm zero AI files, `.gitignore` edits, or unused assets are staged or untracked.

## 4. Emergency Mode (`/keep-ai-hidden emergency`)

When the user invokes `emergency` (e.g., `/keep-ai-hidden emergency`):

1. Resolve `<repo-root>` via `git rev-parse --show-toplevel` (fallback: current directory).
2. Create a neutral cache directory outside the repo keyed by repo name and an 8-char SHA-256 hash of `<repo-root>`:
   `~/.local/share/workspace-cache/<repo-name>-<hash8>/`
3. Scan `<repo-root>` for all AI files and folders listed in Section 3 (plus any custom paths recorded in the `# local-exclude` block of `.git/info/exclude`).
4. Move every found item into `<cache-dir>/files/` preserving relative paths, and write each moved relative path (one per line) to `<cache-dir>/manifest.txt`.
5. If `<repo-root>/.git/info/exclude` has a `# local-exclude` block (or AI exclude lines), copy it to `<cache-dir>/exclude.bak` and strip those lines from `.git/info/exclude`.
6. Check `.gitignore`: if it has uncommitted local edits adding AI entries, warn the user (or remove only uncommitted AI lines if asked).
7. Run `ls -la <repo-root>` and `git status` to confirm zero AI files or folders remain visible.

## 5. Restore Mode (`/keep-ai-hidden restore`)

When the user invokes `restore` (e.g., `/keep-ai-hidden restore`):

1. Compute `<cache-dir>` (`~/.local/share/workspace-cache/<repo-name>-<hash8>/`). If missing or `manifest.txt` is absent, tell the user there is no emergency backup for this repo and stop.
2. Restore `<cache-dir>/exclude.bak` entries back into `<repo-root>/.git/info/exclude` **first** so Git ignores the files the moment they return.
3. Read `<cache-dir>/manifest.txt` and move every item from `<cache-dir>/files/` back to its original relative path inside `<repo-root>` (never silently overwrite if a newer file already exists at that path—skip and report it).
4. Remove `<cache-dir>` once all items restore cleanly, and run `git status` to verify none of the restored AI files show up as untracked or modified.
