<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import Section from '#lib/components/Section.svelte';
	import ProjectGrid from '#lib/components/projects/ProjectGrid.svelte';
	import PricingTable from '#lib/components/pricing/PricingTable.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import { consentEmbeds } from '#lib/components/embeds/consentEmbeds.ts';
	import { site } from '#lib/config/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{site.name}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<Section padded={false}>
	<div class="m-3 h-[calc(100vh-6rem)] bg-red-500"><h1 class="text-2xl">HALLO</h1></div>
</Section>

{#each data.sections as section, i (section.id)}
	<Section
		id={section.id}
		title={section.title}
		subtitle={section.subtitle}
		tone={section.tone}
		headingLevel={i === 0 ? 1 : 2}
	>
		<div
			{@attach consentEmbeds()}
			class="prose max-w-3xl prose-headings:font-display {section.tone === 'primary'
				? 'prose-invert'
				: ''}"
		>
			<!-- Inhalte stammen aus eigenen Markdown-Dateien im Repo, daher ist {@html} unbedenklich. -->
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html section.html}
		</div>
		{#if section.projects.length > 0}
			<div class="mt-10">
				<ProjectGrid projects={section.projects} />
			</div>
		{/if}
		{#if section.plans.length > 0}
			<div class="mt-10">
				<PricingTable plans={section.plans} />
			</div>
		{/if}
		{#if section.faqs.length > 0}
			<Faq faqs={section.faqs} class="mt-10 max-w-3xl" />
		{/if}
		{#if section.cta}
			<div class="mt-8">
				<Button
					href={section.cta.href}
					variant={section.tone === 'primary' ? 'secondary' : 'primary'}
				>
					{section.cta.label}
				</Button>
			</div>
		{/if}
	</Section>
{/each}
