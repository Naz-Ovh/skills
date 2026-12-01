import type { PageServerLoad } from './$types';
import { skills } from '#lib/docs.server.ts';

export const load: PageServerLoad = () => ({ skills });
