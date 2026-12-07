<script lang="ts">
	import type { Project } from '#lib/projects/index.ts';
	import ProjectCard from './ProjectCard.svelte';

	type Props = { projects: Project[]; headingLevel?: 2 | 3 | 4 };

	let { projects, headingLevel = 3 }: Props = $props();
</script>

<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
	{#each projects as project (project.slug)}
		<li>
			<ProjectCard {project} {headingLevel} />
		</li>
	{/each}
</ul>
