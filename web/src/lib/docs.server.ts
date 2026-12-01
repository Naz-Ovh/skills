import { Marked } from 'marked';
import { parse } from 'yaml';

const base = process.env.PAGES_BASE_PATH || '';

const sources = import.meta.glob<string>('../../../docs/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

interface Frontmatter {
  title: string;
  summary: string;
  order: number;
}

interface Page extends Frontmatter {
  slug: string;
  href: string;
  group: string;
  skill?: string;
  body: string;
}

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
const slugify = (text: string) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

function render(markdown: string) {
  const toc: { id: string; label: string }[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({
    walkTokens(token) {
      if (token.type === 'link' && token.href.startsWith('/docs/')) {
        token.href = base + token.href;
      }
    },
    renderer: {
      heading({ tokens, depth, text }) {
        const base = slugify(text);
        const count = used.get(base) ?? 0;
        used.set(base, count + 1);
        const id = count ? `${base}-${count}` : base;
        const label = this.parser.parseInline(tokens);
        if (depth === 2) toc.push({ id, label });
        return `<h${depth} id="${id}">${label}</h${depth}>`;
      },
      code({ text }) {
        const code = escapeHtml(text);
        return `<div class="code"><pre tabindex="0"><code>${code}</code></pre><button class="copy" type="button" aria-live="polite" data-copy="${code}">Copy</button></div>`;
      }
    },
    hooks: {
      postprocess: (html) =>
        html.replaceAll('<table>', '<div class="table"><table>').replaceAll('</table>', '</table></div>')
    }
  });
  return { html: marked.parse(markdown, { async: false }), toc };
}

function load([path, raw]: [string, string]): Page {
  const file = path.split('/docs/').pop() ?? path;
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const data: Partial<Frontmatter> = match ? parse(match[1]) : {};
  for (const field of ['title', 'summary', 'order'] as const) {
    if (data[field] === undefined) throw new Error(`docs/${file}: frontmatter needs "${field}"`);
  }
  const { title, summary, order } = data as Frontmatter;
  const slug = file.replace(/\.md$/, '').replace(/(^|\/)index$/, '');
  const skill = file.match(/^skills\/(.+)\.md$/)?.[1];
  return {
    slug,
    href: `${base}/docs/${slug ? `${slug}/` : ''}`,
    title,
    summary,
    order,
    group: skill ? 'Skills' : 'Getting started',
    skill,
    body: match?.[2] ?? ''
  };
}

const all = Object.entries(sources).map(load);
const byOrder = (a: Page, b: Page) => a.order - b.order || a.title.localeCompare(b.title);
const groups = ['Getting started', 'Skills'].map((title) => ({
  title,
  pages: all.filter((page) => page.group === title).sort(byOrder)
}));
const pages = groups.flatMap((group) => group.pages);

const link = ({ href, title }: Page) => ({ href, title });

export const slugs = pages.map(({ slug }) => slug);
export const navigation = groups.map(({ title, pages }) => ({ title, pages: pages.map(link) }));
export const skills = pages.flatMap(({ skill, summary, href }) =>
  skill ? [{ name: skill, summary, href }] : []
);

export function getPage(slug: string) {
  const index = pages.findIndex((page) => page.slug === slug);
  if (index === -1) return;
  const { body, ...page } = pages[index];
  const [previous, next] = [pages[index - 1], pages[index + 1]];
  return {
    ...page,
    ...render(body),
    previous: previous && link(previous),
    next: next && link(next)
  };
}
