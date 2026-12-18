<!--
	Hero: Der Titel bleibt per `position: sticky` stehen, das Medium darunter scrollt über ihn.
	Die Oberkante des Mediums läuft weich aus, der Titel taucht also darin ein.
	Reines CSS, kein JavaScript pro Frame.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		/** Inhalt in der Mitte (Titel, Text, Button). */
		children: Snippet;
		/** Bild-URL. */
		image?: string;
		/** Video-URL; `image` dient dann als Vorschaubild. */
		video?: string;
		/** Eigener Background, falls weder Bild noch Video gesetzt ist. */
		background?: Snippet;
	};

	let { children, image, video, background }: Props = $props();

	// Bei „Bewegung reduzieren“ bleibt das Video auf dem ersten Bild stehen.
	function autoplay(element: HTMLVideoElement) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		element.play().catch(() => {});
	}
</script>

<section class="hero">
	<div class="title">
		{@render children()}
	</div>
	<div class="media" aria-hidden="true">
		{#if video}
			<video {@attach autoplay} src={video} poster={image} muted loop playsinline></video>
		{:else if image}
			<img src={image} alt="" fetchpriority="high" />
		{:else}
			{@render background?.()}
		{/if}
	</div>
</section>

<style>
	.hero {
		/* Wie viel vom Medium beim Laden unten sichtbar ist. */
		--peek: 42svh;
		/* Länge der weichen Oberkante. */
		--fade: 32svh;
		position: relative;
		padding-top: 0;
	}

	.title {
		position: sticky;
		top: 0;
		display: flex;
		height: 100svh;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1.5rem;
		/* Optische Mitte zwischen Header und Medium. */
		padding: var(--spacing-header) 1.5rem calc(var(--peek) - var(--fade) / 2);
		text-align: center;
	}

	.media {
		position: relative;
		height: calc(100svh + var(--fade));
		margin-top: calc(var(--peek) * -1);
		overflow: clip;
		mask-image: linear-gradient(
			to bottom,
			transparent,
			rgb(0 0 0 / 0.15) calc(var(--fade) * 0.25),
			rgb(0 0 0 / 0.5) calc(var(--fade) * 0.5),
			rgb(0 0 0 / 0.85) calc(var(--fade) * 0.75),
			#000 var(--fade)
		);
	}

	.media > :global(*) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
</style>
