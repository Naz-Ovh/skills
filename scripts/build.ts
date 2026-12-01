// Adds .well-known/ to the built site in dist/. Fails on anything the skills CLI would reject,
// and when skills and docs/skills/ do not match.
import { access, cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { copyOptions, readSkills } from './skills.ts';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const outDir = join(dist, '.well-known', 'agent-skills');

const built = await readSkills(root);
const skills = built.map(({ entry }) => entry);

const documented = (await readdir(join(root, 'docs', 'skills')))
  .filter((file) => file.endsWith('.md'))
  .map((file) => file.slice(0, -3));
for (const { name } of skills) {
  if (!documented.includes(name)) throw new Error(`"${name}" has no page: add docs/skills/${name}.md`);
}
for (const name of documented) {
  if (!skills.some((skill) => skill.name === name)) throw new Error(`docs/skills/${name}.md: there is no skill with this name`);
}

await access(join(dist, 'index.html')).catch(() => {
  throw new Error('dist/ has no site. Run: npm run build');
});
await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
for (const { dir, entry } of built) {
  await cp(dir, join(outDir, entry.name), copyOptions);
}
await writeFile(join(outDir, 'index.json'), `${JSON.stringify({ skills }, null, 2)}\n`);

console.log(`Built ${skills.length} skill(s): ${skills.map(({ name }) => name).join(', ')}`);
