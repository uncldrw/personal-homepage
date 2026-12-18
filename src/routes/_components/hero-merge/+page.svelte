<!-- Testseite für HeroMerge (nur `npm run dev`). -->
<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import Container from '#lib/components/Container.svelte';
	import HeroMerge from './HeroMerge.svelte';
</script>

<svelte:head>
	<title>Test: Sticky-Hero</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<!-- Für ein echtes Medium: <HeroMerge image="/hero.jpg"> oder <HeroMerge video="/hero.mp4">. -->
<HeroMerge>
	<h1 class="text-5xl font-medium tracking-tight text-balance md:text-7xl">
		Kreative Lösungen mit AI
	</h1>
	<p class="max-w-md text-lg text-ink-muted">
		Websites und digitale Produkte, die im Gedächtnis bleiben.
	</p>
	<Button>Termin buchen</Button>

	{#snippet background()}
		<div class="placeholder"></div>
	{/snippet}
</HeroMerge>

<Container>
	<div class="py-32">
		<h2 class="text-4xl font-medium">Hier geht die Seite weiter</h2>
	</div>
</Container>

<style>
	.placeholder {
		background:
			radial-gradient(ellipse 60% 45% at 20% 35%, #9fd4ff, transparent),
			radial-gradient(ellipse 55% 50% at 85% 55%, #7b6cf6, transparent),
			radial-gradient(ellipse 80% 40% at 45% 100%, #ffb27a, transparent),
			linear-gradient(to bottom, #4aa8f7, #0d5bea);
	}
</style>
