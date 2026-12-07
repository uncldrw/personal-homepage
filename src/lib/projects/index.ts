import { allProjects } from '#content-collections';

export type Project = (typeof allProjects)[number];

const compare = (a: Project, b: Project) =>
	a.order - b.order || (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title, 'de');

export const projects: Project[] = allProjects.filter((p) => !p.draft).toSorted(compare);

export function featuredProjects(limit?: number): Project[] {
	const featured = projects.filter((p) => p.featured);
	const list = featured.length > 0 ? featured : projects;
	return limit ? list.slice(0, limit) : list;
}

export function findProject(slug: string) {
	const index = projects.findIndex((p) => p.slug === slug);
	if (index === -1) return undefined;
	return {
		project: projects[index],
		previous: projects[index - 1],
		next: projects[index + 1]
	};
}

export function projectTags(list: Project[] = projects): string[] {
	return [...new Set(list.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b, 'de'));
}

export const projectHref = (project: Pick<Project, 'slug'>) => `/referenzen/${project.slug}`;
