<!--
	Häufige Fragen als Akkordeon. Antworten kommen als HTML aus `content/faqs`; Einträge mit
	`block: projects` zeigen zusätzlich eine Auswahl an Referenzen.

	<Faq faqs={data.faqs} />
-->
<script lang="ts">
	import { Accordion, AccordionItem } from '#lib/components/accordion/index.ts';
	import ProjectGrid from '#lib/components/projects/ProjectGrid.svelte';
	import type { Faq } from '#lib/faq/index.ts';

	type Props = {
		faqs: Faq[];
		/** Mehrere Antworten gleichzeitig offen lassen. */
		multiple?: boolean;
		headingLevel?: 2 | 3 | 4;
		class?: string;
	};

	let { faqs, multiple = false, headingLevel = 3, class: className = '' }: Props = $props();

	const cardLevel = $derived(Math.min(headingLevel + 1, 4) as 3 | 4);
</script>

<Accordion {multiple} class={className}>
	{#each faqs as faq (faq.slug)}
		<AccordionItem title={faq.question} {headingLevel}>
			<div class="prose max-w-none text-ink-muted">
				<!-- Inhalte stammen aus eigenen Markdown-Dateien im Repo, daher ist {@html} unbedenklich. -->
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html faq.html}
			</div>
			{#if faq.projects.length > 0}
				<div class="mt-6">
					<ProjectGrid projects={faq.projects} headingLevel={cardLevel} />
				</div>
			{/if}
		</AccordionItem>
	{/each}
</Accordion>
