import { allSections } from '#content-collections';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({
	sections: allSections.toSorted((a, b) => a.order - b.order)
});
