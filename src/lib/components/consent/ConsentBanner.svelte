<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { Cookie, X } from '@lucide/svelte';
	import { afterNavigate } from '$app/navigation';
	import Button from '#lib/components/Button.svelte';
	import Modal from '#lib/components/overlay/Modal.svelte';
	import { site } from '#lib/config/site.ts';
	import { activeCategories } from '#lib/consent/active.ts';
	import { consent, type ConsentTab } from '#lib/consent/consent.svelte.ts';
	import ConsentSettings from './ConsentSettings.svelte';

	onMount(() => consent.init());

	// Nach jedem Seitenwechsel startet das Banner wieder in der Übersicht.
	afterNavigate(() => {
		consent.tab = 'overview';
	});

	const visible = $derived(consent.ready && consent.bannerOpen);
	const closable = $derived(!consent.needed || consent.decided);

	const optional = activeCategories
		.filter((g) => g.services.some((s) => s.requiresConsent))
		.map((g) => g.label);

	const tabs: { id: ConsentTab; label: string }[] = [
		{ id: 'overview', label: 'Übersicht' },
		{ id: 'settings', label: 'Einstellungen' }
	];

	const uid = $props.id();
	const tabButtons: Record<string, HTMLButtonElement> = {};

	function select(tab: ConsentTab, focus = false) {
		consent.tab = tab;
		if (focus) tabButtons[tab]?.focus();
	}

	function onTabKeydown(event: KeyboardEvent) {
		const index = tabs.findIndex((t) => t.id === consent.tab);
		const next = {
			ArrowRight: (index + 1) % tabs.length,
			ArrowLeft: (index - 1 + tabs.length) % tabs.length,
			Home: 0,
			End: tabs.length - 1
		}[event.key];
		if (next === undefined) return;
		event.preventDefault();
		select(tabs[next].id, true);
	}

	const isBar = site.consent.banner !== 'modal';

	function onKeydown(event: KeyboardEvent) {
		if (isBar && visible && closable && event.key === 'Escape') consent.close();
	}

	// Footer-Link „Cookie-Einstellungen“: Fokus auf den aktiven Tab setzen.
	$effect(() => {
		if (!consent.focusRequest) return;
		void tick().then(() => tabButtons[consent.tab]?.focus());
	});
</script>

{#snippet panel()}
	<!-- Im Modal-Modus übernimmt das Modal Überschrift und Schließen-Button. -->
	{#if isBar}
		<div class="flex items-center justify-between gap-4">
			<h2 id="{uid}-title" class="text-base font-semibold">Cookie-Einstellungen</h2>
			{#if closable}
				<button
					type="button"
					class="-mr-2 rounded-md p-2 text-ink-muted hover:bg-primary-50 hover:text-ink"
					aria-label="Schließen"
					onclick={() => consent.close()}
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			{/if}
		</div>
	{/if}

	<div class="mt-2 border-b border-primary-100">
		<div role="tablist" aria-labelledby={isBar ? `${uid}-title` : undefined} class="flex gap-1">
			{#each tabs as tab (tab.id)}
				{@const selected = consent.tab === tab.id}
				<button
					bind:this={tabButtons[tab.id]}
					type="button"
					role="tab"
					id="{uid}-tab-{tab.id}"
					aria-selected={selected}
					aria-controls="{uid}-panel"
					tabindex={selected ? 0 : -1}
					class="-mb-px border-b-2 px-3 py-2 text-sm font-medium {selected
						? 'border-primary-600 text-ink'
						: 'border-transparent text-ink-muted hover:text-ink'}"
					onclick={() => select(tab.id)}
					onkeydown={onTabKeydown}
				>
					{tab.label}
				</button>
			{/each}
		</div>
	</div>

	<div id="{uid}-panel" role="tabpanel" aria-labelledby="{uid}-tab-{consent.tab}" class="pt-4">
		{#if consent.tab === 'overview'}
			<div class="flex items-center gap-3">
				<span
					class="grid size-9 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-600 ring-1 ring-primary-100"
					aria-hidden="true"
				>
					<Cookie class="size-5" strokeWidth={1.75} />
				</span>
				<p class="min-w-0 text-sm text-ink-muted">
					{optional.length
						? 'Externe Dienste laden wir nur mit Ihrer Einwilligung.'
						: 'Wir nutzen nur technisch notwendige Dienste.'}
					<a href="/datenschutz" class="underline">Mehr erfahren</a>
				</p>
			</div>
			<!-- Gleich große Buttons nebeneinander; Ablehnen ist genauso direkt erreichbar. -->
			<div class="mt-4 grid grid-cols-2 gap-2">
				<Button variant="secondary" size="sm" onclick={() => consent.rejectAll()}>Ablehnen</Button>
				<Button size="sm" onclick={() => consent.acceptAll()}>Alle akzeptieren</Button>
			</div>
		{:else}
			<ConsentSettings />
		{/if}
	</div>
{/snippet}

<svelte:window onkeydown={onKeydown} />

{#if !isBar}
	<Modal
		open={visible}
		title="Datenschutz-Einstellungen"
		size="md"
		dismissible={closable}
		closeButton={closable}
		onclose={() => consent.close()}
	>
		{@render panel()}
	</Modal>
{:else if visible}
	<section
		aria-labelledby="{uid}-title"
		class="fixed bottom-4 left-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-surface p-5 text-ink shadow-2xl ring-1 ring-primary-100"
	>
		{@render panel()}
	</section>
{/if}
