import { error } from '@sveltejs/kit';
import { allPages } from '#content-collections';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => allPages.map((page) => ({ slug: page.slug }));

export const load: PageLoad = ({ params }) => {
	const page = allPages.find((p) => p.slug === params.slug);
	if (!page) error(404, 'Seite nicht gefunden');
	return { page };
};
