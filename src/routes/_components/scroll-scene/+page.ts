import { error } from '@sveltejs/kit';
import { dev } from '$app/env';
import type { PageLoad } from './$types';

// Demoseite für ScrollScene – wie /_components nur lokal, im Produktions-Build 404.
export const prerender = false;

export const load: PageLoad = () => {
	if (!dev) error(404, 'Not found');
};
