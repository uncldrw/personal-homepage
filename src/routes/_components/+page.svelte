<!--
	Testseite zum Durchklicken aller Komponenten (nur `npm run dev`).
	Der Ordner ist in vite/detect-services.ts ausgenommen, damit die Test-Embeds
	nicht in Banner und Datenschutzerklärung der Live-Seite landen.
-->
<script lang="ts">
	import { Accordion, AccordionItem } from '#lib/components/accordion/index.ts';
	import Button from '#lib/components/Button.svelte';
	import ConsentSettings from '#lib/components/consent/ConsentSettings.svelte';
	import ConsentSettingsLink from '#lib/components/consent/ConsentSettingsLink.svelte';
	import Container from '#lib/components/Container.svelte';
	import { GoogleMap, IFrame, OsmMap, YouTube, EmbedGate } from '#lib/components/embeds/index.ts';
	import Faq from '#lib/components/Faq.svelte';
	import GradientBlur from '#lib/components/GradientBlur.svelte';
	import Address from '#lib/components/legal/Address.svelte';
	import DraftNotice from '#lib/components/legal/DraftNotice.svelte';
	import Imprint from '#lib/components/legal/Imprint.svelte';
	import PrivacyPolicy from '#lib/components/legal/PrivacyPolicy.svelte';
	import { Modal, overlay } from '#lib/components/overlay/index.ts';
	import PageTemplate from '#lib/components/PageTemplate.svelte';
	import { PriceCard, PricingTable } from '#lib/components/pricing/index.ts';
	import { ProjectCard, ProjectGrid } from '#lib/components/projects/index.ts';
	import Section from '#lib/components/Section.svelte';
	import { Tab, TabList, TabPanel, Tabs } from '#lib/components/tabs/index.ts';
	import { site } from '#lib/config/site.ts';
	import { consentServices } from '#lib/consent/active.ts';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import type { BillingInterval } from '#lib/pricing/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const groups = [
		['layout', 'Layout'],
		['ui', 'UI'],
		['inhalte', 'Inhalte'],
		['consent', 'Consent & Embeds'],
		['recht', 'Recht']
	];

	let clicks = $state(0);
	let modalOpen = $state(false);
	let modalSize = $state<'sm' | 'md' | 'lg' | 'xl' | 'full'>('md');
	let placement = $state<'center' | 'bottom' | 'left' | 'right'>('center');
	let dismissible = $state(true);
	let accordionOpen = $state(false);
	let tab = $state('eins');
	let billing = $state<BillingInterval>('monthly');
	let blurActive = $state(true);
</script>

{#snippet expect(text: string)}
	<p class="mt-10 mb-4 text-sm text-ink-muted first:mt-0"><strong>Erwartet:</strong> {text}</p>
{/snippet}

<PageTemplate title="Testseite" description="Alle Komponenten zum Ausprobieren (nur lokal).">
	<p>Header, Footer, ConsentBanner und ServiceAssets kommen aus dem Layout und laufen hier mit.</p>
	<ul>
		{#each groups as [id, label] (id)}
			<li><a href="#{id}">{label}</a></li>
		{/each}
	</ul>
</PageTemplate>

<Section id="layout" title="Layout" subtitle="Section im Ton „default“" tone="default">
	{@render expect('Container begrenzt die Breite und zentriert den Inhalt.')}
	<Container><div class="rounded-lg bg-primary-50 p-4">Inhalt im Container</div></Container>

	{@render expect('Der Button blendet den Blur weich ein und aus; unten ist er am stärksten.')}
	<Button size="sm" onclick={() => (blurActive = !blurActive)}>
		Blur {blurActive ? 'aus' : 'ein'}
	</Button>
	<div class="relative mt-4 h-48 overflow-hidden rounded-lg bg-surface-alt p-4 text-xl">
		{#each { length: 8 }, i (i)}
			<p>Zeile {i + 1}: Dieser Text wird unscharf.</p>
		{/each}
		<GradientBlur side="bottom" blur={8} active={blurActive} />
	</div>
</Section>

<Section id="ton-alt" title="Section „alt“" tone="alt">
	{@render expect('Abgesetzter Hintergrund.')}
</Section>
<Section id="ton-primary" title="Section „primary“" tone="primary">
	<p>Erwartet: dunkler Hintergrund; der Header passt sich beim Darüberscrollen an.</p>
</Section>

<Section id="ui" title="UI">
	{@render expect('Alle Varianten haben Hover-Zustände, der Zähler steigt, „disabled“ nicht.')}
	<div class="flex flex-wrap items-center gap-3">
		{#each ['primary', 'secondary', 'ghost'] as const as variant (variant)}
			<Button {variant} onclick={() => clicks++}>{variant}</Button>
			<Button {variant} size="sm" onclick={() => clicks++}>{variant} sm</Button>
		{/each}
		<Button disabled onclick={() => clicks++}>disabled</Button>
		<Button href="#layout" variant="ghost">Als Link</Button>
	</div>
	<p class="mt-3">Klicks: {clicks}</p>

	{@render expect(
		'Öffnet mit Animation. Schließen per X, Esc, Klick daneben, Button – außer „schließbar“ ist aus, dann nur per Button. Der Fokus kehrt danach zurück.'
	)}
	<div class="flex flex-wrap items-center gap-4">
		<label>
			Größe
			<select bind:value={modalSize} class="rounded border p-1">
				{#each ['sm', 'md', 'lg', 'xl', 'full'] as s (s)}<option>{s}</option>{/each}
			</select>
		</label>
		<label>
			Position
			<select bind:value={placement} class="rounded border p-1">
				{#each ['center', 'bottom', 'left', 'right'] as p (p)}<option>{p}</option>{/each}
			</select>
		</label>
		<label><input type="checkbox" bind:checked={dismissible} /> schließbar</label>
		<Button onclick={() => (modalOpen = true)}>Modal öffnen (bind:open)</Button>
		<Button variant="secondary" onclick={() => overlay.open('test-modal')}>
			Per overlay.open()
		</Button>
	</div>
	<Modal
		bind:open={modalOpen}
		size={modalSize}
		{placement}
		{dismissible}
		title="Test-Modal"
		description="Beschreibung des Dialogs"
	>
		<p>Inhalt des Modals.</p>
		{#snippet footer({ close })}
			<Button onclick={close}>Schließen</Button>
		{/snippet}
	</Modal>
	<Modal id="test-modal" title="Modal über overlay">
		<p>Geöffnet über die ID.</p>
	</Modal>

	{@render expect(
		'Im ersten Accordion ist immer nur ein Eintrag offen, im zweiten mehrere. Der Button steuert Eintrag A.'
	)}
	<Button size="sm" onclick={() => (accordionOpen = !accordionOpen)}>
		Eintrag A {accordionOpen ? 'schließen' : 'öffnen'}
	</Button>
	<Accordion class="mt-4">
		<AccordionItem title="Eintrag A" bind:open={accordionOpen}>
			<input class="rounded border p-1" placeholder="Eingabe bleibt erhalten" />
		</AccordionItem>
		<AccordionItem title="Eintrag B">Inhalt B</AccordionItem>
		<AccordionItem title="Deaktiviert" disabled>Nicht erreichbar</AccordionItem>
	</Accordion>
	<Accordion multiple class="mt-6">
		<AccordionItem title="Mehrfach 1">Inhalt 1</AccordionItem>
		<AccordionItem title="Mehrfach 2">Inhalt 2</AccordionItem>
	</Accordion>

	{@render expect(
		'Wechsel per Klick, ←/→, Pos1/Ende. Eingabe in Tab 1 geht beim Wechsel verloren, in Tab 2 bleibt sie.'
	)}
	{#each ['underline', 'pill'] as const as variant (variant)}
		<Tabs {variant} bind:value={tab} class="mb-6">
			<TabList aria-label="Test-Tabs {variant}">
				<Tab value="eins">Tab 1</Tab>
				<Tab value="zwei">Tab 2</Tab>
				<Tab value="drei" disabled>Deaktiviert</Tab>
			</TabList>
			<TabPanel value="eins">
				<input class="mt-3 rounded border p-1" placeholder="wird neu gemountet" />
			</TabPanel>
			<TabPanel value="zwei" keepMounted>
				<input class="mt-3 rounded border p-1" placeholder="keepMounted" />
			</TabPanel>
		</Tabs>
	{/each}
	<p>Aktiver Wert: {tab}</p>
</Section>

<Section id="inhalte" title="Inhalte" tone="alt">
	{@render expect('Einzelne Karte und Raster; Klick führt zur Referenz.')}
	{#if data.projects.length > 0}
		<div class="mb-6 max-w-sm"><ProjectCard project={data.projects[0]} /></div>
	{/if}
	<ProjectGrid projects={data.projects} />

	{@render expect('Preiskarte mit Badge und Hervorhebung.')}
	<div class="max-w-sm">
		<PriceCard
			name="Testpaket"
			description="Nur zum Testen"
			price={24.5}
			interval="month"
			note="Hinweiszeile"
			features={['Merkmal 1', 'Merkmal 2']}
			badge="Beliebt"
			highlighted
			cta={{ label: 'Zum Kontakt', href: '/kontakt' }}
		/>
	</div>

	{@render expect('Der Umschalter ändert die Preise; der angezeigte Wert folgt.')}
	<PricingTable plans={data.plans} bind:billing />
	<p class="mt-3">billing: {billing}</p>

	{@render expect('Fragen klappen einzeln auf; Einträge mit Referenzen zeigen Karten.')}
	<Faq faqs={data.faqs} />
</Section>

<Section id="consent" title="Consent & Embeds">
	{@render expect(
		'Ohne Zustimmung nur Platzhalter, keine Anfrage an Dritte (Netzwerk-Tab). Nach Zustimmung lädt der Inhalt; die Liste aktualisiert sich.'
	)}
	<ul class="mb-4">
		{#each consentServices as service (service.id)}
			<li>{service.name}: {consent.has(service.id) ? '✅ erlaubt' : '⛔ gesperrt'}</li>
		{/each}
	</ul>
	<div class="flex flex-wrap items-center gap-3">
		<Button size="sm" onclick={() => consent.acceptAll()}>Alle akzeptieren</Button>
		<Button size="sm" variant="secondary" onclick={() => consent.rejectAll()}>Alle ablehnen</Button>
		<ConsentSettingsLink />
	</div>

	{@render expect('ConsentSettings einzeln: Auswahl ändern und speichern wirkt auf die Liste.')}
	<ConsentSettings />

	<div class="mt-10 grid gap-6 md:grid-cols-2">
		<div>
			<h3 class="mb-2 font-semibold">YouTube</h3>
			<YouTube id="aqz-KE-bpKQ" title="Big Buck Bunny" />
		</div>
		<div>
			<h3 class="mb-2 font-semibold">GoogleMap</h3>
			<GoogleMap query="Brandenburger Tor, Berlin" />
		</div>
		<div>
			<h3 class="mb-2 font-semibold">OsmMap</h3>
			<OsmMap lat={52.5163} lon={13.3777} />
		</div>
		<div>
			<h3 class="mb-2 font-semibold">IFrame (unbekannter Anbieter)</h3>
			<IFrame src="https://example.org" title="example.org" />
		</div>
		<div>
			<h3 class="mb-2 font-semibold">EmbedGate (eigener Inhalt)</h3>
			<EmbedGate service="youtube" name="Testinhalt">
				<p class="p-4">Freigeschaltet (hängt an der YouTube-Zustimmung).</p>
			</EmbedGate>
		</div>
	</div>
</Section>

<Section id="recht" title="Recht" tone="alt">
	{@render expect('Adresse und Entwurfshinweis (nur bei legal.draft); Texte klappen auf.')}
	<Address name={site.owner.name} address={site.owner.address} />
	<DraftNotice />
	<Accordion class="mt-6">
		<AccordionItem title="Imprint">
			<div class="prose max-w-3xl"><Imprint /></div>
		</AccordionItem>
		<AccordionItem title="PrivacyPolicy">
			<div class="prose max-w-3xl"><PrivacyPolicy /></div>
		</AccordionItem>
	</Accordion>
</Section>
