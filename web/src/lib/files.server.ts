import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { Marked } from 'marked';
import { readSkills } from '../../../scripts/skills.ts';

export interface PreviewFile {
  path: string;
  id: string;
  raw: string;
  size: string;
  source?: string;
  frontmatter?: string;
  html?: string;
}

export interface FileTree {
  folders: (FileTree & { name: string })[];
  files: { label: string; id: string }[];
}

export interface SkillFiles {
  name: string;
  files: PreviewFile[];
  tree: FileTree;
}

// npm runs the dev and build scripts from web/.
const root = resolve('..');
const base = process.env.PAGES_BASE_PATH || '';
const MAX_PREVIEW_BYTES = 256 * 1024;

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

// Skill files are shown, never trusted: no raw HTML, images or relative links.
const marked = new Marked({
  renderer: {
    html: ({ text }) => escapeHtml(text),
    image: ({ text }) => escapeHtml(text),
    link({ href, tokens }) {
      const label = this.parser.parseInline(tokens);
      return /^https?:\/\//i.test(href) ? `<a href="${escapeHtml(href)}">${label}</a>` : label;
    },
    heading({ tokens, depth }) {
      const level = Math.min(depth + 2, 6);
      return `<h${level} class="h${depth}">${this.parser.parseInline(tokens)}</h${level}>`;
    },
    code: ({ text }) => `<pre><code>${escapeHtml(text)}</code></pre>`
  }
});

async function readPreview(dir: string, name: string, path: string) {
  const bytes = await readFile(join(dir, path));
  const file: PreviewFile = {
    path,
    id: `file-${path.replace(/[^A-Za-z0-9]+/g, '-')}`,
    raw: `${base}/.well-known/agent-skills/${name}/${path}`,
    size: bytes.length < 1024 ? `${bytes.length} B` : `${(bytes.length / 1024).toFixed(1)} KB`
  };
  if (bytes.length > MAX_PREVIEW_BYTES || bytes.includes(0)) return file;

  file.source = bytes.toString('utf8');
  if (extname(path).toLowerCase() === '.md') {
    const [, frontmatter = '', body] = file.source.match(
      /^(?:---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$))?([\s\S]*)$/
    )!;
    file.frontmatter = frontmatter;
    file.html = marked.parse(body, { async: false });
  }
  return file;
}

// Folders first, then files, as in an editor. SKILL.md leads its folder.
function buildTree(files: PreviewFile[]): FileTree {
  const top: FileTree = { folders: [], files: [] };
  for (const file of files) {
    const parts = file.path.split('/');
    const label = parts.pop() ?? file.path;
    let node = top;
    for (const part of parts) {
      let folder = node.folders.find(({ name }) => name === part);
      if (!folder) node.folders.push((folder = { name: part, folders: [], files: [] }));
      node = folder;
    }
    node.files.push({ label, id: file.id });
  }
  return top;
}

export async function getFiles(name: string): Promise<SkillFiles | undefined> {
  const skill = (await readSkills(root)).find(({ entry }) => entry.name === name);
  if (!skill) return;
  const paths = [...skill.entry.files].sort(
    (a, b) => Number(b === 'SKILL.md') - Number(a === 'SKILL.md') || (a < b ? -1 : 1)
  );
  const files = await Promise.all(paths.map((path) => readPreview(skill.dir, name, path)));
  if (new Set(files.map(({ id }) => id)).size !== files.length) {
    throw new Error(`${name}: two file names are too similar to link to`);
  }
  return { name, files, tree: buildTree(files) };
}
