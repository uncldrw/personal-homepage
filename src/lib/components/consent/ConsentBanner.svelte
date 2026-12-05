<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '#lib/components/Button.svelte';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import ConsentSettings from './ConsentSettings.svelte';

	onMount(() => consent.init());

	const visible = $derived(
		consent.needed && consent.ready && !consent.decided && !consent.settingsOpen
	);
</script>

{#if visible}
	<section
		aria-labelledby="consent-title"
		class="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl bg-surface p-6 text-ink shadow-2xl ring-1 ring-primary-100"
	>
		<h2 id="consent-title" class="text-lg font-semibold">Datenschutz-Einstellungen</h2>
		<p class="mt-2 text-sm text-ink-muted">
			Diese Website bindet Inhalte externer Anbieter ein, z. B. Videos oder Karten. Diese laden wir
			nur mit Ihrer Einwilligung. Sie können Ihre Auswahl jederzeit in den Cookie-Einstellungen
			ändern. Mehr dazu in der <a href="/datenschutz" class="underline">Datenschutzerklärung</a>.
		</p>
		<div class="mt-4 flex flex-wrap gap-3">
			<Button onclick={() => consent.acceptAll()}>Alle akzeptieren</Button>
			<Button variant="secondary" onclick={() => consent.rejectAll()}>Nur notwendige</Button>
			<Button variant="ghost" onclick={() => consent.openSettings()}>Einstellungen</Button>
		</div>
	</section>
{/if}

<ConsentSettings />
