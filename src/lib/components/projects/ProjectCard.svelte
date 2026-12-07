<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import { projectHref, type Project } from '#lib/projects/index.ts';

	type Props = { project: Project; headingLevel?: 2 | 3 | 4 };

	let { project, headingLevel = 3 }: Props = $props();

	const meta = $derived([project.client, project.year].filter(Boolean).join(' · '));
	const initials = $derived(
		project.title
			.split(/\s+/)
			.slice(0, 2)
			.map((word) => word[0])
			.join('')
			.toUpperCase()
	);
</script>

<article
	class="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-ink/10 transition-shadow focus-within:ring-2 focus-within:ring-primary-500 hover:shadow-lg"
>
	<div class="aspect-[4/3] overflow-hidden bg-primary-50">
		{#if project.cover}
			<img
				src={project.cover}
				alt={project.coverAlt ?? ''}
				loading="lazy"
				decoding="async"
				class="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
			/>
		{:else}
			<div
				class="flex size-full items-center justify-center font-display text-6xl font-bold text-primary-600/40"
				aria-hidden="true"
			>
				{initials}
			</div>
		{/if}
	</div>

	<div class="flex flex-1 flex-col p-6">
		{#if meta}
			<p class="text-sm text-ink-muted">{meta}</p>
		{/if}
		<svelte:element this={`h${headingLevel}`} class="mt-1 text-xl font-bold tracking-tight">
			<a href={projectHref(project)} class="after:absolute after:inset-0 focus:outline-none">
				{project.title}
			</a>
		</svelte:element>
		<p class="mt-3 text-ink-muted">{project.summary}</p>

		<div class="mt-auto flex items-end justify-between gap-4 pt-6">
			{#if project.tags.length > 0}
				<ul class="flex flex-wrap gap-2" aria-label="Leistungen">
					{#each project.tags as tag (tag)}
						<li class="rounded-full bg-surface-alt px-3 py-1 text-xs font-medium text-ink-muted">
							{tag}
						</li>
					{/each}
				</ul>
			{/if}
			<ArrowUpRight
				class="size-5 shrink-0 text-ink-muted transition-colors group-hover:text-brand"
				aria-hidden="true"
			/>
		</div>
	</div>
</article>
