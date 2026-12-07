<!--
	Karte für ein Preispaket. Reine Darstellung – den Wechsel Monatlich/Jährlich übernimmt
	<PricingTable>. Zusätzlicher Inhalt (children) erscheint unter der Feature-Liste.

	<PriceCard name="Plus" price={59} interval="month" features={['…']} highlighted badge="Beliebt"
		cta={{ label: 'Anfragen', href: '/kontakt' }} />
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Check } from '@lucide/svelte';
	import Button from '#lib/components/Button.svelte';
	import { formatPrice } from '#lib/pricing/index.ts';

	type Props = {
		name: string;
		description?: string;
		/** Preis in Euro für den angegebenen Zeitraum. */
		price: number;
		interval: 'month' | 'year';
		/** Zeile unter dem Preis, z. B. „entspricht 24 € pro Monat“. */
		note?: string;
		features?: string[];
		/** Hebt die Karte hervor (Ring, gefüllter Button). */
		highlighted?: boolean;
		/** Kleines Label über der Karte, z. B. „Beliebt“. */
		badge?: string;
		cta?: { label: string; href: string };
		headingLevel?: 2 | 3 | 4;
		class?: string;
		children?: Snippet;
	};

	let {
		name,
		description,
		price,
		interval,
		note,
		features = [],
		highlighted = false,
		badge,
		cta,
		headingLevel = 3,
		class: className = '',
		children
	}: Props = $props();

	const id = $props.id();
	const unit = $derived(interval === 'month' ? 'Monat' : 'Jahr');
</script>

<article
	aria-labelledby="{id}-name"
	class={[
		'relative flex h-full flex-col rounded-2xl bg-surface p-8 text-ink',
		highlighted ? 'shadow-xl ring-2 ring-primary-600' : 'ring-1 ring-ink/10',
		className
	]}
>
	{#if badge}
		<p
			class="absolute -top-3 left-8 rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-surface"
		>
			{badge}
		</p>
	{/if}

	<svelte:element this={`h${headingLevel}`} id="{id}-name" class="text-xl font-semibold">
		{name}
	</svelte:element>
	{#if description}
		<p class="mt-2 text-sm text-ink-muted">{description}</p>
	{/if}

	<p class="mt-6 flex items-baseline gap-1">
		<span class="text-4xl font-bold tracking-tight">{formatPrice(price)}</span>
		<span class="text-sm text-ink-muted">
			<span aria-hidden="true">/</span><span class="sr-only">pro</span>
			{unit}
		</span>
	</p>
	{#if note}
		<p class="mt-1 text-sm text-ink-muted">{note}</p>
	{/if}

	<div class="mt-8 flex-1">
		{#if features.length > 0}
			<ul class="space-y-3 text-sm">
				{#each features as feature (feature)}
					<li class="flex gap-3">
						<Check class="size-5 shrink-0 text-primary-600" aria-hidden="true" />
						{feature}
					</li>
				{/each}
			</ul>
		{/if}
		{@render children?.()}
	</div>

	{#if cta}
		<Button href={cta.href} variant={highlighted ? 'primary' : 'secondary'} class="mt-8 w-full">
			{cta.label}
		</Button>
	{/if}
</article>
