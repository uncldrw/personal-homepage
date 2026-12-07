import { faqs } from '#lib/faq/index.ts';
import { plans } from '#lib/pricing/index.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({ plans, faqs: faqs() });
