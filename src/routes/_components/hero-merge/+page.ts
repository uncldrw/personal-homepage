import { error } from '@sveltejs/kit';
import { dev } from '$app/env';
import type { PageLoad } from './$types';

// Testseite für den Sticky-Hero – wie /_components nur lokal, im Produktions-Build 404.
export const prerender = false;

export const load: PageLoad = () => {
	if (!dev) error(404, 'Not found');
};
