import { error } from '@sveltejs/kit';
import { findProject, projects } from '#lib/projects/index.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => projects.map((p) => ({ slug: p.slug }));

export const load: PageLoad = ({ params }) => {
	const found = findProject(params.slug);
	if (!found) error(404, 'Projekt nicht gefunden');
	return found;
};
