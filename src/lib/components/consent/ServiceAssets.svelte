<script lang="ts">
	import { activeServices } from '#lib/consent/active.ts';
	import { consent } from '#lib/consent/consent.svelte.ts';

	const withAssets = activeServices.filter((s) => s.assets);
	const loaded = $derived(
		withAssets.filter((s) => !s.requiresConsent || (consent.ready && consent.has(s.id)))
	);
</script>

<svelte:head>
	{#each loaded as service (service.id)}
		{#each service.assets?.preconnect ?? [] as href (href)}
			<link rel="preconnect" {href} crossorigin="anonymous" />
		{/each}
		{#each service.assets?.stylesheets ?? [] as href (href)}
			<link rel="stylesheet" {href} />
		{/each}
		{#each service.assets?.scripts ?? [] as src (src)}
			<script {src} async></script>
		{/each}
	{/each}
</svelte:head>
