<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import { isActive } from '#lib/consent/active.ts';
	import { services, type ServiceDefinition } from '#lib/consent/registry.ts';

	type Props = {
		service: string;
		aspect?: string;
		loadLabel?: string;
		poster?: string;
		children: Snippet;
	};

	let {
		service,
		aspect = '16 / 9',
		loadLabel = 'Inhalt laden',
		poster,
		children
	}: Props = $props();

	const definition = $derived(
		(services as Record<string, ServiceDefinition>)[service] as ServiceDefinition | undefined
	);
	const allowed = $derived(definition?.requiresConsent === false || consent.has(service));

	onMount(() => {
		consent.init();
		if (import.meta.env.DEV && !isActive(service)) {
			console.warn(
				`[consent] Dienst "${service}" wird eingebunden, ist aber nicht aktiv. Bitte in site.services.enabled eintragen.`
			);
		}
	});
</script>

<div
	class="relative w-full overflow-hidden rounded-xl bg-surface-alt ring-1 ring-primary-100"
	style:aspect-ratio={aspect}
>
	{#if allowed}
		{@render children()}
	{:else}
		{#if poster}
			<img src={poster} alt="" class="absolute inset-0 size-full object-cover opacity-40" />
		{/if}
		<div
			class="relative flex size-full flex-col items-center justify-center gap-3 p-6 text-center text-sm"
		>
			<p class="max-w-md text-ink-muted">
				Hier wird ein Inhalt von <strong class="text-ink">{definition?.name ?? service}</strong>
				angezeigt. Beim Laden werden Daten an {definition?.provider.name ?? 'den Anbieter'} übertragen.
				Mehr dazu in der <a href="/datenschutz" class="underline">Datenschutzerklärung</a>.
			</p>
			<button
				type="button"
				class="rounded-lg bg-primary-600 px-4 py-2 font-medium text-surface hover:bg-primary-700"
				onclick={() => consent.allowOnce(service)}
			>
				{loadLabel}
			</button>
			<button
				type="button"
				class="text-ink-muted underline hover:text-ink"
				onclick={() => consent.allow(service)}
			>
				{definition?.name ?? service} immer erlauben
			</button>
		</div>
	{/if}
</div>
