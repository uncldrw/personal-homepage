<!--
	Ein auf- und zuklappbarer Eintrag. Funktioniert innerhalb eines <Accordion> oder allein.

	Der Inhalt (children) kann alles sein – Text, Bilder, ganze Komponenten. Er bleibt auch
	zugeklappt im DOM (nur `inert`), Komponenten darin behalten also ihren Zustand.

	Statt `title` lässt sich der Kopf frei gestalten:

	<AccordionItem>
		{#snippet header({ open })}
			<span class="flex items-center gap-3"><Star class="size-5" /> Highlights</span>
		{/snippet}
		<MeineKomponente />
	</AccordionItem>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { untrack } from 'svelte';
	import { ChevronDown } from '@lucide/svelte';
	import { getAccordionGroup } from './accordion.svelte.ts';

	type Props = {
		/** Einfacher Text als Kopfzeile. Alternativ das `header`-Snippet nutzen. */
		title?: string;
		/** Frei gestaltbarer Kopf; bekommt den aktuellen Zustand übergeben. */
		header?: Snippet<[{ open: boolean }]>;
		/** Offen-Zustand, per `bind:open` auch von außen steuerbar. */
		open?: boolean;
		disabled?: boolean;
		/** Überschriftenebene des Kopfes – passend zur Gliederung der Seite wählen. */
		headingLevel?: 2 | 3 | 4 | 5 | 6;
		class?: string;
		/** Zusätzliche Klassen für den Inhaltsbereich (z. B. anderes Padding). */
		contentClass?: string;
		children: Snippet;
	};

	let {
		title,
		header,
		open = $bindable(false),
		disabled = false,
		headingLevel = 3,
		class: className = '',
		contentClass = '',
		children
	}: Props = $props();

	const id = $props.id();
	const group = getAccordionGroup();

	// Starten im Einzelmodus mehrere Einträge offen, bleibt nur der erste offen. Das wird schon
	// beim Initialisieren entschieden, damit Server und Browser gleich rendern (kein Springen).
	if (open && group && !group.multiple) {
		if (group.current === null) group.activate(id);
		else open = false;
	}

	// Wird dieser Eintrag geöffnet (per Klick oder von außen), meldet er sich bei der Gruppe …
	$effect(() => {
		if (open) group?.activate(id);
	});

	// … und schließt sich, sobald in der Gruppe ein anderer Eintrag geöffnet wird.
	$effect(() => {
		if (!group || group.multiple || group.current === null || group.current === id) return;
		if (untrack(() => open)) open = false;
	});
</script>

<div class={['group/accordion', className]} data-state={open ? 'open' : 'closed'}>
	<svelte:element this={`h${headingLevel}`} class="m-0">
		<button
			type="button"
			id="{id}-trigger"
			aria-expanded={open}
			aria-controls="{id}-content"
			{disabled}
			class="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-display text-lg font-medium transition-colors hover:text-ink-muted disabled:cursor-not-allowed disabled:opacity-50"
			onclick={() => (open = !open)}
		>
			<span class="min-w-0 flex-1">
				{#if header}
					{@render header({ open })}
				{:else}
					{title}
				{/if}
			</span>
			<ChevronDown
				class={[
					'size-5 shrink-0 transition-transform duration-300 motion-reduce:transition-none',
					open && 'rotate-180'
				]}
				aria-hidden="true"
			/>
		</button>
	</svelte:element>

	<!-- Höhe animiert über grid-template-rows (0fr ↔ 1fr) – klappt mit beliebigem Inhalt. -->
	<div
		class={[
			'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
			open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
		]}
	>
		<div
			id="{id}-content"
			role="region"
			aria-labelledby="{id}-trigger"
			inert={!open}
			class="min-h-0 overflow-hidden"
		>
			<div class={['pb-6', contentClass]}>
				{@render children()}
			</div>
		</div>
	</div>
</div>
