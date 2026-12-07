<script lang="ts">
	import Container from '#lib/components/Container.svelte';
	import ProjectGrid from '#lib/components/projects/ProjectGrid.svelte';
	import { site } from '#lib/config/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let active = $state<string | null>(null);

	const visible = $derived(
		active ? data.projects.filter((p) => p.tags.includes(active as string)) : data.projects
	);

	const filterClass =
		'rounded-full px-4 py-2 text-sm font-medium ring-1 ring-ink/10 transition-colors hover:bg-surface-alt aria-pressed:bg-ink aria-pressed:text-surface aria-pressed:ring-ink';
</script>

<svelte:head>
	<title>{site.projects.title} · {site.name}</title>
	<meta name="description" content={site.projects.description} />
</svelte:head>

<Container>
	<div class="py-16 sm:py-24">
		<h1 class="text-4xl font-bold tracking-tight sm:text-5xl">{site.projects.title}</h1>
		{#if site.projects.intro}
			<p class="mt-4 max-w-2xl text-lg text-ink-muted">{site.projects.intro}</p>
		{/if}

		{#if data.tags.length > 1}
			<div class="mt-10 flex flex-wrap gap-2" role="group" aria-label="Nach Leistung filtern">
				<button
					type="button"
					class={filterClass}
					aria-pressed={active === null}
					onclick={() => (active = null)}
				>
					Alle
				</button>
				{#each data.tags as tag (tag)}
					<button
						type="button"
						class={filterClass}
						aria-pressed={active === tag}
						onclick={() => (active = active === tag ? null : tag)}
					>
						{tag}
					</button>
				{/each}
			</div>
		{/if}

		<p class="sr-only" aria-live="polite">{visible.length} Projekte</p>

		<div class="mt-8">
			{#if visible.length > 0}
				<ProjectGrid projects={visible} headingLevel={2} />
			{:else}
				<p class="text-ink-muted">Noch keine Projekte vorhanden.</p>
			{/if}
		</div>
	</div>
</Container>
