<script lang="ts">
	import type { HTMLIframeAttributes } from 'svelte/elements';
	import { resolveEmbed } from '#lib/consent/active.ts';
	import EmbedGate from './EmbedGate.svelte';

	type Props = HTMLIframeAttributes & {
		src: string;
		title?: string;
		service?: string;
		aspect?: string;
		poster?: string;
		loadLabel?: string;
	};

	let {
		src,
		title = 'Eingebetteter Inhalt',
		service,
		aspect,
		poster,
		loadLabel,
		width,
		height,
		class: className = '',
		...rest
	}: Props = $props();

	const resolved = $derived(resolveEmbed(src, service));
	const ratio = $derived(
		aspect ?? (Number(width) > 0 && Number(height) > 0 ? `${width} / ${height}` : '16 / 9')
	);
	const gateId = $derived(
		resolved.kind === 'service'
			? resolved.service.id
			: resolved.kind === 'unknown'
				? `extern:${resolved.host}`
				: ''
	);
</script>

{#if resolved.kind === 'internal'}
	<iframe {src} {title} {width} {height} class={className} {...rest}></iframe>
{:else}
	<EmbedGate
		service={gateId}
		name={resolved.kind === 'unknown' ? resolved.host : undefined}
		provider={resolved.kind === 'unknown' ? resolved.host : undefined}
		aspect={ratio}
		{poster}
		{loadLabel}
	>
		<iframe
			{src}
			{title}
			loading="lazy"
			{...rest}
			class="absolute inset-0 size-full border-0 {className}"
		></iframe>
	</EmbedGate>
{/if}
