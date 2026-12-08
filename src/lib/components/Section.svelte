<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';

	type Props = {
		id?: string;
		title?: string;
		subtitle?: string;
		tone?: 'default' | 'alt' | 'primary';
		/** Die erste Sektion der Startseite trägt das einzige h1 der Seite. */
		headingLevel?: 1 | 2;
		/** Innenabstand entfernen (seitlich und vertikal). */
		padded?: boolean;
		/**
		 * Hintergrundbild oder -video. Rein dekorativ (für Screenreader verborgen).
		 * Bei Videos wird `poster` bei reduzierter Bewegung statt des Videos gezeigt.
		 */
		background?: { type: 'image'; src: string } | { type: 'video'; src: string; poster?: string };
		/** Abdunkelnde Ebene über dem Hintergrund, damit der Text lesbar bleibt. */
		overlay?: boolean;
		children: Snippet;
	};

	let {
		id,
		title,
		subtitle,
		tone = 'default',
		headingLevel = 2,
		padded = true,
		background,
		overlay = true,
		children
	}: Props = $props();

	const tones = {
		default: 'bg-surface',
		alt: 'bg-surface-alt',
		primary: 'bg-primary-700'
	};

	// Über einem abgedunkelten Medium ist der Text immer hell.
	const dark = $derived(tone === 'primary' || (!!background && overlay));
	const posterSrc = $derived(background?.type === 'video' ? background.poster : undefined);

	const headingId = $derived(title ? `${id ?? 'section'}-title` : undefined);
</script>

<!-- Vertikales Padding sitzt innen, damit padding-top der Sektion für den Header-Offset frei bleibt. -->
<section
	{id}
	aria-labelledby={headingId}
	data-header-theme={dark ? 'dark' : undefined}
	class="scroll-mt-20 {tones[tone]} {dark ? 'text-surface' : 'text-ink'} {background
		? 'relative isolate overflow-hidden'
		: ''}"
>
	{#if background}
		<div class="absolute inset-0 -z-10" aria-hidden="true">
			{#if background.type === 'image'}
				<img src={background.src} alt="" class="size-full object-cover" />
			{:else}
				{#if posterSrc}
					<img src={posterSrc} alt="" class="size-full object-cover" />
				{/if}
				<video
					src={background.src}
					poster={posterSrc}
					autoplay
					muted
					loop
					playsinline
					preload="metadata"
					class="absolute inset-0 size-full object-cover motion-reduce:hidden"
				></video>
			{/if}
			{#if overlay}
				<div class="absolute inset-0 bg-ink/60"></div>
			{/if}
		</div>
	{/if}
	<Container {padded}>
		<div class={padded ? 'py-16 sm:py-24' : ''}>
			{#if title}
				<svelte:element
					this={`h${headingLevel}`}
					id={headingId}
					class={headingLevel === 1
						? 'text-4xl font-bold tracking-tight sm:text-5xl'
						: 'text-3xl font-bold tracking-tight'}
				>
					{title}
				</svelte:element>
			{/if}
			{#if subtitle}
				<p class="mt-3 text-lg {dark ? 'text-primary-100' : 'text-ink-muted'}">
					{subtitle}
				</p>
			{/if}
			<div class={title || subtitle ? 'mt-8' : ''}>
				{@render children()}
			</div>
		</div>
	</Container>
</section>
