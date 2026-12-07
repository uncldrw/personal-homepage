import { projects, projectTags } from '#lib/projects/index.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({ projects, tags: projectTags() });
