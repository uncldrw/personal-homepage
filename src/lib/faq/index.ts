import { allFaqs } from '#content-collections';
import { featuredProjects, type Project } from '#lib/projects/index.ts';

export type Faq = (typeof allFaqs)[number] & {
	/** Aufgelöster `block: projects` – leer, wenn der Eintrag keinen Baustein hat. */
	projects: Project[];
};

/** FAQ-Einträge aus `content/faqs`, sortiert nach `order`, Bausteine bereits aufgelöst. */
export function faqs(limit?: number): Faq[] {
	const list = allFaqs
		.toSorted((a, b) => a.order - b.order || a.question.localeCompare(b.question, 'de'))
		.map((faq) => ({
			...faq,
			projects: faq.block === 'projects' ? featuredProjects(faq.limit) : []
		}));
	return limit ? list.slice(0, limit) : list;
}
