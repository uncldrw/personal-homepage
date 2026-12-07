import { error } from '@sveltejs/kit';
import { dev } from '$app/env';
import { faqs } from '#lib/faq/index.ts';
import { plans } from '#lib/pricing/index.ts';
import { projects } from '#lib/projects/index.ts';
import type { PageLoad } from './$types';

// Nur für die lokale Entwicklung: nie prerendern, im Produktions-Build 404.
export const prerender = false;

export const load: PageLoad = () => {
	if (!dev) error(404, 'Not found');
	return { faqs: faqs(), plans, projects };
};
