// Finds and validates skills. Used by build.ts and by the website's file preview.
import { readFile, readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { parse } from 'yaml';

interface Location {
  source: string;
  name: string;
}

export interface Skill {
  dir: string;
  entry: { name: string; description: string; files: string[] };
}

// Keep in step with "paths" in skills.sh.json.
const SOURCES = ['skills', 'tools/forgedoc/skills'];

// Never published. Every other dotfile is kept.
const IGNORED = new Set([
  '.git',
  '.gitignore',
  '.gitattributes',
  '.gitkeep',
  '.DS_Store',
  '.env',
  '.env.local',
  '.idea',
  '.vscode',
]);
export const copyOptions = { recursive: true, filter: (source: string) => !IGNORED.has(basename(source)) };

const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// The CLI requests these paths without URL-encoding them.
const SAFE_PATH = /^[A-Za-z0-9._\/-]+$/;

async function listFiles(dir: string, prefix = ''): Promise<string[]> {
  const files: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (IGNORED.has(entry.name)) continue;
    const path = prefix + entry.name;
    if (entry.isDirectory()) files.push(...(await listFiles(join(dir, entry.name), `${path}/`)));
    else if (entry.isFile()) files.push(path);
    else throw new Error(`${join(dir, entry.name)}: only regular files are allowed`);
  }
  return files.sort();
}

async function listSkills(root: string, source: string): Promise<Location[]> {
  const entries = await readdir(join(root, source), { withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const names = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  if (names.length === 0) {
    throw new Error(`${source}: no skills found. For a submodule, run: git submodule update --init`);
  }
  return names.map((name) => ({ source, name }));
}

async function readSkill(root: string, { source, name }: Location): Promise<Skill> {
  const dir = join(root, source, name);
  const fail: (message: string) => never = (message) => {
    throw new Error(`${source}/${name}: ${message}`);
  };
  if (!NAME.test(name) || name.length > 64) fail('invalid folder name');

  const files = await listFiles(dir);
  if (!files.includes('SKILL.md')) fail('missing SKILL.md');
  for (const file of files) {
    if (!SAFE_PATH.test(file) || file.includes('..')) fail(`unsupported file name "${file}"`);
  }

  const raw = await readFile(join(dir, 'SKILL.md'), 'utf8');
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!frontmatter) return fail('SKILL.md has no frontmatter');
  const data = parse(frontmatter[1]) ?? {};
  if (data.name !== name) fail('frontmatter "name" must match the folder name');
  if (typeof data.description !== 'string' || !data.description.trim()) fail('missing description');
  if (data.description.length > 1024) fail('description is longer than 1024 characters');

  return { dir, entry: { name, description: data.description, files } };
}

export async function readSkills(root: string): Promise<Skill[]> {
  const found = (await Promise.all(SOURCES.map((source) => listSkills(root, source)))).flat();
  const owners = new Map<string, string>();
  for (const { source, name } of found) {
    if (owners.has(name)) throw new Error(`"${name}" is in both ${owners.get(name)} and ${source}`);
    owners.set(name, source);
  }
  found.sort((a, b) => (a.name < b.name ? -1 : 1));
  return Promise.all(found.map((skill) => readSkill(root, skill)));
}
