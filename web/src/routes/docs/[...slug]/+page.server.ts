import type { EntryGenerator, PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getFiles } from '#lib/files.server.ts';
import { getPage, navigation, slugs } from '#lib/docs.server.ts';

export const entries: EntryGenerator = () => slugs.map((slug) => ({ slug }));

export const load: PageServerLoad = async ({ params }) => {
  const page = getPage(params.slug.replace(/\/$/, '')); // Rest params keep the trailing slash.
  if (!page) error(404, 'Page not found');
  const skill = page.skill ? await getFiles(page.skill) : undefined;
  return { page, navigation, skill };
};
