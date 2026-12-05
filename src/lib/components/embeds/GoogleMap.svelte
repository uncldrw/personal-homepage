<script lang="ts">
	import EmbedGate from './EmbedGate.svelte';

	type Props = { query: string; title?: string; zoom?: number; aspect?: string };

	let { query, title = `Karte: ${query}`, zoom = 15, aspect = '4 / 3' }: Props = $props();

	const src = $derived(
		`https://www.google.com/maps?${new URLSearchParams({ q: query, z: String(zoom), output: 'embed' })}`
	);
</script>

<EmbedGate service="googleMaps" loadLabel="Karte laden" {aspect}>
	<iframe
		{src}
		{title}
		class="absolute inset-0 size-full border-0"
		loading="lazy"
		referrerpolicy="no-referrer-when-downgrade"
	></iframe>
</EmbedGate>
