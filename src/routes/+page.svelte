<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import Section from '#lib/components/Section.svelte';
	import { site } from '#lib/config/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{site.name}</title>
	<meta name="description" content={site.description} />
</svelte:head>

{#each data.sections as section, i (section.id)}
	<Section
		id={section.id}
		title={section.title}
		subtitle={section.subtitle}
		tone={section.tone}
		headingLevel={i === 0 ? 1 : 2}
	>
		<div
			class="prose max-w-3xl prose-headings:font-display {section.tone === 'primary'
				? 'prose-invert'
				: ''}"
		>
			<!-- Inhalte stammen aus eigenen Markdown-Dateien im Repo, daher ist {@html} unbedenklich. -->
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html section.html}
		</div>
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
