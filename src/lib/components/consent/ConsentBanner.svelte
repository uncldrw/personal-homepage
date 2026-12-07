<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { Check, X } from '@lucide/svelte';
	import { afterNavigate } from '$app/navigation';
	import Button from '#lib/components/Button.svelte';
	import Modal from '#lib/components/overlay/Modal.svelte';
	import { site } from '#lib/config/site.ts';
	import { activeCategories } from '#lib/consent/active.ts';
	import { consent, type ConsentTab } from '#lib/consent/consent.svelte.ts';
	import ConsentSettings from './ConsentSettings.svelte';

	/**
	 * Tabs (Übersicht / Einstellungen) sind vorerst ausgeblendet – das Banner zeigt nur
	 * Text plus Akzeptieren/Ablehnen. Zum Reaktivieren einfach auf `true` setzen.
	 */
	const showTabs = false;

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
	let actions = $state<HTMLDivElement>();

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

	// Footer-Link „Cookie-Einstellungen“: Fokus ins Banner setzen.
	$effect(() => {
		if (!consent.focusRequest) return;
		void tick().then(() => {
			if (showTabs) tabButtons[consent.tab]?.focus();
			else actions?.querySelector('button')?.focus();
		});
	});
</script>

{#snippet overview()}
	<div>
		<!-- Im Modal-Modus übernimmt das Modal die Überschrift. -->
		{#if isBar}
			<h2 id="{uid}-title" class="text-base font-semibold">Cookie-Einstellungen</h2>
		{/if}
		<p class="mt-1 text-sm text-ink-muted">
			{#if optional.length}
				Externe Dienste wie Schriftarten laden wir erst nach Ihrer Zustimmung.
			{:else}
				Wir nutzen nur technisch notwendige Cookies – kein Tracking.
			{/if}
			<a href="/datenschutz" class="underline">Mehr erfahren</a>
		</p>
	</div>
	<!-- Gleich große Buttons nebeneinander; Ablehnen ist genauso direkt erreichbar. -->
	<div bind:this={actions} class="mt-5 grid grid-cols-2 gap-2">
		<Button size="sm" onclick={() => consent.acceptAll()}>
			<Check class="size-4" aria-hidden="true" />Alles akzeptieren
		</Button>
		<Button variant="secondary" size="sm" onclick={() => consent.rejectAll()}>
			<X class="size-4" aria-hidden="true" />Ablehnen
		</Button>
	</div>
{/snippet}

{#snippet panel()}
	{#if showTabs}
		<div class="border-b border-primary-100">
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
				{@render overview()}
			{:else}
				<ConsentSettings />
			{/if}
		</div>
	{:else}
		{@render overview()}
	{/if}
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
		class="fixed right-4 bottom-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-surface p-5 text-ink shadow-2xl ring-1 ring-primary-100"
	>
		{@render panel()}
	</section>
{/if}
