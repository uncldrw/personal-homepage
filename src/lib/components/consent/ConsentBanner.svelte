<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { Check, X } from '@lucide/svelte';
	import { afterNavigate } from '$app/navigation';
	import Button from '#lib/components/Button.svelte';
	import Modal from '#lib/components/overlay/Modal.svelte';
	import { Tabs, TabList, Tab, TabPanel } from '#lib/components/tabs/index.ts';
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

	const uid = $props.id();
	let tabs = $state<ReturnType<typeof Tabs<ConsentTab>>>();
	let actions = $state<HTMLDivElement>();

	const isBar = site.consent.banner !== 'modal';

	function onKeydown(event: KeyboardEvent) {
		if (isBar && visible && closable && event.key === 'Escape') consent.close();
	}

	// Footer-Link „Cookie-Einstellungen“: Fokus ins Banner setzen.
	$effect(() => {
		if (!consent.focusRequest) return;
		void tick().then(() => {
			if (showTabs) tabs?.focus();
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
		<Button size="sm" onclick={() => consent.acceptAll()}>Alles akzeptieren</Button>
		<Button variant="secondary" size="sm" onclick={() => consent.rejectAll()}>Ablehnen</Button>
	</div>
{/snippet}

{#snippet panel()}
	{#if showTabs}
		<Tabs bind:this={tabs} bind:value={consent.tab}>
			<TabList aria-labelledby={isBar ? `${uid}-title` : undefined}>
				<Tab value="overview">Übersicht</Tab>
				<Tab value="settings">Einstellungen</Tab>
			</TabList>
			<TabPanel value="overview" class="pt-4">{@render overview()}</TabPanel>
			<!-- Ohne keepMounted: ConsentSettings wird beim Öffnen frisch mit der Auswahl vorbelegt. -->
			<TabPanel value="settings" class="pt-4"><ConsentSettings /></TabPanel>
		</Tabs>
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
