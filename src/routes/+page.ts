import { allSections } from '#content-collections';
import { featuredProjects } from '#lib/projects/index.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	sections: allSections
		.toSorted((a, b) => a.order - b.order)
		.map((section) => ({
			...section,
			projects: section.block === 'projects' ? featuredProjects(section.limit) : []
		}))
});
