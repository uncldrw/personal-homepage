<script lang="ts">
	import { ArrowLeft, ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import Button from '#lib/components/Button.svelte';
	import Container from '#lib/components/Container.svelte';
	import { consentEmbeds } from '#lib/components/embeds/consentEmbeds.ts';
	import { site } from '#lib/config/site.ts';
	import { projectHref } from '#lib/projects/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const project = $derived(data.project);

	const facts = $derived(
		[
			{ label: 'Kunde', value: project.client },
			{ label: 'Jahr', value: project.year?.toString() },
			{ label: 'Rolle', value: project.role },
			{ label: 'Leistungen', value: project.tags.join(', ') }
		].filter((fact) => fact.value)
	);
</script>

<svelte:head>
	<title>{project.title} · {site.projects.title} · {site.name}</title>
	<meta name="description" content={project.summary} />
	<meta property="og:title" content={project.title} />
	<meta property="og:description" content={project.summary} />
	{#if project.cover}
		<meta property="og:image" content={new URL(project.cover, site.url).href} />
	{/if}
</svelte:head>

<Container>
	<article class="py-16 sm:py-24">
		<a
			href="/referenzen"
			class="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-brand"
		>
			<ArrowLeft class="size-4" aria-hidden="true" />
			Alle {site.projects.title}
		</a>

		<header class="mt-6">
			<h1 class="text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
			<p class="mt-4 max-w-2xl text-lg text-ink-muted">{project.summary}</p>

			{#if facts.length > 0}
				<dl class="mt-8 grid gap-6 border-y border-ink/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
					{#each facts as fact (fact.label)}
						<div>
							<dt class="text-sm text-ink-muted">{fact.label}</dt>
							<dd class="mt-1 font-medium">{fact.value}</dd>
						</div>
					{/each}
				</dl>
			{/if}

			{#if project.url}
				<div class="mt-8">
					<Button
						href={project.url}
						target="_blank"
						rel="noopener noreferrer"
						iconEnd={ArrowUpRight}
					>
						Projekt ansehen
					</Button>
				</div>
			{/if}
		</header>

		{#if project.cover}
			<img
				src={project.cover}
				alt={project.coverAlt ?? ''}
				class="mt-12 aspect-video w-full rounded-2xl object-cover"
			/>
		{/if}

		{#key project.html}
			<div {@attach consentEmbeds()} class="prose mt-12 max-w-3xl prose-headings:font-display">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html project.html}
			</div>
		{/key}

		{#if data.previous || data.next}
			<nav
				aria-label="Weitere Projekte"
				class="mt-16 grid gap-4 border-t border-ink/10 pt-8 sm:grid-cols-2"
			>
				{#if data.previous}
					<a href={projectHref(data.previous)} class="group flex flex-col gap-1">
						<span class="inline-flex items-center gap-2 text-sm text-ink-muted">
							<ArrowLeft class="size-4" aria-hidden="true" /> Vorheriges Projekt
						</span>
						<span class="font-display text-lg font-bold transition-colors group-hover:text-brand">
							{data.previous.title}
						</span>
					</a>
				{/if}
				{#if data.next}
					<a
						href={projectHref(data.next)}
						class="group flex flex-col gap-1 sm:col-start-2 sm:items-end sm:text-right"
					>
						<span class="inline-flex items-center gap-2 text-sm text-ink-muted">
							Nächstes Projekt <ArrowRight class="size-4" aria-hidden="true" />
						</span>
						<span class="font-display text-lg font-bold transition-colors group-hover:text-brand">
							{data.next.title}
						</span>
					</a>
				{/if}
			</nav>
		{/if}
	</article>
</Container>
