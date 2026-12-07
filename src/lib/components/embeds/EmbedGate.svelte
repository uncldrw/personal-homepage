<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import { getService, isActive } from '#lib/consent/active.ts';

	type Props = {
		service: string;
		name?: string;
		provider?: string;
		aspect?: string;
		loadLabel?: string;
		poster?: string;
		class?: string;
		children: Snippet;
	};

	let {
		service,
		name,
		provider,
		aspect = '16 / 9',
		loadLabel = 'Inhalt laden',
		poster,
		class: className = '',
		children
	}: Props = $props();

	const definition = $derived(getService(service));
	const label = $derived(name ?? definition?.name ?? service);
	const providerName = $derived(provider ?? definition?.provider.name ?? 'den Anbieter');
	const allowed = $derived(consent.has(service));
	const remember = $derived(consent.canRemember(service));

	onMount(() => {
		consent.init();
		if (!import.meta.env.DEV) return;
		if (!definition) {
			console.warn(
				`[consent] Für "${service}" gibt es keinen Eintrag in der Dienste-Registry. Bitte unter site.services.custom anlegen, damit Banner und Datenschutzerklärung ihn kennen.`
			);
		} else if (!isActive(service)) {
			console.warn(
				`[consent] Dienst "${service}" wird eingebunden, ist aber nicht aktiv. Bitte in site.services.enabled eintragen.`
			);
		}
	});
</script>

<div
	class="relative w-full overflow-hidden rounded-xl bg-surface-alt ring-1 ring-primary-100 {className}"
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
				Hier wird ein Inhalt von <strong class="text-ink">{label}</strong>
				angezeigt. Beim Laden werden Daten an {providerName} übertragen. Mehr dazu in der
				<a href="/datenschutz" class="underline">Datenschutzerklärung</a>.
			</p>
			<button
				type="button"
				class="rounded-lg bg-primary-600 px-4 py-2 font-medium text-surface hover:bg-primary-700"
				onclick={() => consent.allowOnce(service)}
			>
				{loadLabel}
			</button>
			{#if remember}
				<button
					type="button"
					class="text-ink-muted underline hover:text-ink"
					onclick={() => consent.allow(service)}
				>
					{label} immer erlauben
				</button>
			{/if}
		</div>
	{/if}
</div>
