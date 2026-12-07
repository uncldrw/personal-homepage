<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '#lib/components/Button.svelte';
	import Modal from '#lib/components/overlay/Modal.svelte';
	import { site } from '#lib/config/site.ts';
	import { activeCategories } from '#lib/consent/active.ts';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import ConsentSettings from './ConsentSettings.svelte';

	onMount(() => consent.init());

	const visible = $derived(consent.ready && consent.bannerOpen && !consent.settingsOpen);

	const optional = activeCategories
		.filter((g) => g.services.some((s) => s.requiresConsent))
		.map((g) => g.label);
</script>

{#snippet text()}
	<p class="text-sm text-ink-muted">
		{#if optional.length}
			Diese Website nutzt Dienste externer Anbieter ({optional.join(', ')}). Diese laden wir nur mit
			Ihrer Einwilligung.
		{:else}
			Diese Website nutzt nur technisch notwendige Dienste.
		{/if}
		Ihre Auswahl können Sie jederzeit in den Cookie-Einstellungen ändern. Mehr dazu in der
		<a href="/datenschutz" class="underline">Datenschutzerklärung</a>.
	</p>
{/snippet}

{#snippet actions()}
	<!-- Ablehnen und Akzeptieren bewusst gleichwertig gestaltet (keine Dark Patterns). -->
	<Button variant="secondary" onclick={() => consent.rejectAll()}>Alle deaktivieren</Button>
	<Button variant="secondary" onclick={() => consent.acceptAll()}>Alle akzeptieren</Button>
	<Button variant="ghost" onclick={() => consent.openSettings()}>Einstellungen</Button>
{/snippet}

{#if site.consent.banner === 'modal'}
	<Modal open={visible} title="Datenschutz-Einstellungen" size="md" dismissible={false}>
		{@render text()}
		{#snippet footer()}
			{@render actions()}
		{/snippet}
	</Modal>
{:else if visible}
	<section
		aria-labelledby="consent-title"
		class="fixed bottom-4 left-4 z-50 w-[calc(100%-2rem)] max-w-md rounded-2xl bg-surface p-6 text-ink shadow-2xl ring-1 ring-primary-100"
	>
		<h2 id="consent-title" class="text-lg font-semibold">Datenschutz-Einstellungen</h2>
		<div class="mt-2">{@render text()}</div>
		<div class="mt-4 flex flex-wrap gap-3">{@render actions()}</div>
	</section>
{/if}

<ConsentSettings />
