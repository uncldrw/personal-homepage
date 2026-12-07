import { allSections } from '#content-collections';
import { faqs } from '#lib/faq/index.ts';
import { plans } from '#lib/pricing/index.ts';
import { featuredProjects } from '#lib/projects/index.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	sections: allSections
		.toSorted((a, b) => a.order - b.order)
		.map((section) => ({
			...section,
			projects: section.block === 'projects' ? featuredProjects(section.limit) : [],
			plans: section.block === 'pricing' ? plans : [],
			faqs: section.block === 'faq' ? faqs(section.limit) : []
		}))
});
