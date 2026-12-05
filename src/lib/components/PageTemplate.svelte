<script lang="ts">
	import type { Snippet } from 'svelte';
	import { site } from '#lib/config/site.ts';
	import Container from './Container.svelte';

	type Props = { title: string; description?: string; children: Snippet };

	let { title, description, children }: Props = $props();
</script>

<svelte:head>
	<title>{title} · {site.name}</title>
	<meta name="description" content={description ?? site.description} />
</svelte:head>

<Container>
	<article class="py-16 sm:py-24">
		<h1 class="text-4xl font-bold tracking-tight">{title}</h1>
		<div class="prose mt-8 max-w-3xl prose-headings:font-display">
			{@render children()}
		</div>
	</article>
</Container>
