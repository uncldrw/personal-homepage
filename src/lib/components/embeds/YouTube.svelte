<script lang="ts">
	import EmbedGate from './EmbedGate.svelte';

	type Props = { id: string; title: string; start?: number; poster?: string; aspect?: string };

	let { id, title, start, poster, aspect }: Props = $props();

	const src = $derived(
		`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0${start ? `&start=${start}` : ''}`
	);
</script>

<EmbedGate service="youtube" loadLabel="Video laden" {poster} {aspect}>
	<iframe
		{src}
		{title}
		class="absolute inset-0 size-full"
		allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
		referrerpolicy="strict-origin-when-cross-origin"
		allowfullscreen
	></iframe>
</EmbedGate>
