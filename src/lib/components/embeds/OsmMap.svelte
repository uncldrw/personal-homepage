<script lang="ts">
	import EmbedGate from './EmbedGate.svelte';

	type Props = { lat: number; lon: number; zoom?: number; title?: string; aspect?: string };

	let { lat, lon, zoom = 15, title = 'Karte', aspect = '4 / 3' }: Props = $props();

	const src = $derived.by(() => {
		const span = 360 / 2 ** (zoom + 1);
		const bbox = [lon - span, lat - span / 2, lon + span, lat + span / 2].join(',');
		return `https://www.openstreetmap.org/export/embed.html?${new URLSearchParams({
			bbox,
			layer: 'mapnik',
			marker: `${lat},${lon}`
		})}`;
	});
</script>

<EmbedGate service="openStreetMap" loadLabel="Karte laden" {aspect}>
	<iframe {src} {title} class="absolute inset-0 size-full border-0" loading="lazy"></iframe>
</EmbedGate>
