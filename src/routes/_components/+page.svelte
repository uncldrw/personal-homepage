<!--
	Testseite zum Durchklicken aller Komponenten (nur `npm run dev`, Produktion: 404).
	Der Ordner ist in vite/detect-services.ts ausgenommen, damit die Test-Embeds
	nicht in Banner und Datenschutzerklärung der Live-Seite landen.

	Neue Komponente: Eintrag in `nav` anlegen und eine <Demo> mit derselben id ergänzen.
-->
<script lang="ts">
	import { Accordion, AccordionItem } from '#lib/components/accordion/index.ts';
	import { ArrowLeft, ArrowRight } from '@lucide/svelte';
	import Button from '#lib/components/Button.svelte';
	import ConsentSettings from '#lib/components/consent/ConsentSettings.svelte';
	import ConsentSettingsLink from '#lib/components/consent/ConsentSettingsLink.svelte';
	import Container from '#lib/components/Container.svelte';
	import { EmbedGate, GoogleMap, IFrame, OsmMap, YouTube } from '#lib/components/embeds/index.ts';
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
	import ScrollScene from '#lib/components/ScrollScene.svelte';
	import type { SceneTimeline } from '#lib/motion/index.ts';
	import Section from '#lib/components/Section.svelte';

	// Inline-SVG als Demo-Hintergrund, damit keine Bilddatei nötig ist.
	const demoBackground =
		'data:image/svg+xml,' +
		encodeURIComponent(
			'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#0ea5e9"/></linearGradient></defs><rect width="800" height="400" fill="url(#g)"/><circle cx="620" cy="90" r="140" fill="#fff" opacity=".25"/></svg>'
		);
	import { Tab, TabList, TabPanel, Tabs } from '#lib/components/tabs/index.ts';
	import { site } from '#lib/config/site.ts';
	import { consentServices } from '#lib/consent/active.ts';
	import { consent } from '#lib/consent/consent.svelte.ts';
	import type { BillingInterval } from '#lib/pricing/index.ts';
	import Demo from './Demo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const nav = [
		{
			id: 'layout',
			label: 'Layout',
			items: [
				['container', 'Container'],
				['section', 'Section'],
				['page-template', 'PageTemplate'],
				['gradient-blur', 'GradientBlur'],
				['scroll-scene', 'ScrollScene']
			]
		},
		{
			id: 'ui',
			label: 'UI',
			items: [
				['button', 'Button'],
				['modal', 'Modal'],
				['accordion', 'Accordion'],
				['tabs', 'Tabs']
			]
		},
		{
			id: 'inhalte',
			label: 'Inhalte',
			items: [
				['project-card', 'ProjectCard'],
				['project-grid', 'ProjectGrid'],
				['price-card', 'PriceCard'],
				['pricing-table', 'PricingTable'],
				['faq', 'Faq']
			]
		},
		{
			id: 'consent',
			label: 'Consent & Embeds',
			items: [
				['consent-status', 'Consent-Status'],
				['consent-settings', 'ConsentSettings'],
				['youtube', 'YouTube'],
				['google-map', 'GoogleMap'],
				['osm-map', 'OsmMap'],
				['iframe', 'IFrame'],
				['embed-gate', 'EmbedGate']
			]
		},
		{
			id: 'recht',
			label: 'Recht',
			items: [
				['address', 'Address'],
				['draft-notice', 'DraftNotice'],
				['imprint', 'Imprint'],
				['privacy-policy', 'PrivacyPolicy']
			]
		}
	] as const;

	type Group = (typeof nav)[number]['id'];
	const groupOf = (id: Group) => nav.find((g) => g.id === id)!;

	let clicks = $state(0);
	let modalOpen = $state(false);
	let modalSize = $state<'sm' | 'md' | 'lg' | 'xl' | 'full'>('md');
	let placement = $state<'center' | 'bottom' | 'left' | 'right'>('center');
	let dismissible = $state(true);
	let accordionOpen = $state(false);
	let tab = $state('eins');
	let billing = $state<BillingInterval>('monthly');
	let blurActive = $state(true);
	let blurSide = $state<'top' | 'bottom' | 'left' | 'right'>('bottom');
	let sceneLength = $state(2);
	let sceneProgress = $state(0);
	const sceneTimeline: SceneTimeline = (tl, { q }) => {
		tl.to(q('[data-scene-title]'), { scale: 0.85, autoAlpha: 0.3, ease: 'none' });
	};

	// Hebt in der Navigation die Karte hervor, die gerade im oberen Bildschirmdrittel steht.
	let active = $state('');
	$effect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) if (entry.isIntersecting) active = entry.target.id;
			},
			{ rootMargin: '-20% 0px -70% 0px' }
		);
		for (const el of document.querySelectorAll('[data-demo]')) observer.observe(el);
		return () => observer.disconnect();
	});

	const select = 'rounded-md border border-ink/20 bg-surface px-2 py-1';
</script>

<svelte:head>
	<title>Komponenten · {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet groupHeading(id: Group)}
	{@const group = groupOf(id)}
	<div class="flex items-baseline justify-between border-b border-ink/10 pb-2">
		<h2 class="text-2xl font-bold tracking-tight">{group.label}</h2>
		<span class="text-sm text-ink-muted">{group.items.length} Komponenten</span>
	</div>
{/snippet}

<div
	class="mx-auto max-w-7xl px-4 pt-28 pb-24 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12"
>
	<aside class="mb-10 lg:mb-0">
		<nav
			aria-label="Komponenten"
			class="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
			data-lenis-prevent
		>
			<ul class="flex flex-wrap gap-2 lg:block lg:space-y-6">
				{#each nav as group (group.id)}
					<li>
						<a
							href="#{group.id}"
							class="block rounded-full bg-surface-alt px-3 py-1 text-sm font-semibold lg:rounded-none lg:bg-transparent lg:p-0 lg:text-xs lg:tracking-wider lg:text-ink-muted lg:uppercase"
						>
							{group.label}
						</a>
						<ul class="mt-2 hidden space-y-0.5 border-l border-ink/10 lg:block">
							{#each group.items as [id, label] (id)}
								<li>
									<a
										href="#{id}"
										aria-current={active === id ? 'location' : undefined}
										class="-ml-px block border-l-2 py-0.5 pl-3 font-mono text-sm transition-colors {active ===
										id
											? 'border-primary-600 text-primary-700'
											: 'border-transparent text-ink-muted hover:text-ink'}"
									>
										{label}
									</a>
								</li>
							{/each}
						</ul>
					</li>
				{/each}
			</ul>
		</nav>
	</aside>

	<div class="min-w-0 space-y-16">
		<header>
			<p class="text-sm font-semibold text-primary-600">Nur lokal sichtbar</p>
			<h1 class="mt-1 text-4xl font-bold tracking-tight">Komponenten</h1>
			<p class="mt-3 max-w-2xl text-ink-muted">
				Jede Karte zeigt eine Komponente mit dem erwarteten Verhalten zum Abhaken. Header, Footer,
				ConsentBanner und ServiceAssets kommen aus dem Layout und laufen auf dieser Seite mit.
			</p>
		</header>

		<!-- Layout -->
		<section id="layout" class="scroll-mt-24 space-y-6">
			{@render groupHeading('layout')}

			<Demo
				id="container"
				name="Container"
				file="Container.svelte"
				expect={[
					'Inhalt ist auf max. 64 rem begrenzt und zentriert.',
					'Seitlicher Abstand von 1 rem.',
					'Mit padded={false} entfällt der seitliche Abstand.'
				]}
			>
				<div class="space-y-3 rounded-lg bg-surface-alt py-4">
					<Container>
						<div class="rounded-md bg-primary-100 p-4 text-center text-sm">Inhalt im Container</div>
					</Container>
					<Container padded={false}>
						<div class="rounded-md bg-primary-100 p-4 text-center text-sm">
							Inhalt im Container ohne Padding
						</div>
					</Container>
				</div>
			</Demo>

			<Demo
				id="section"
				name="Section"
				file="Section.svelte"
				class="p-0"
				expect={[
					'Drei Hintergrundtöne: default, alt, primary.',
					'Unterzeile in primary ist hell und gut lesbar.',
					'Der Header wird über „primary“ hell (data-header-theme="dark").',
					'Mit padded={false} entfällt der Innenabstand komplett.',
					'Mit background (Bild oder Video) liegt das Medium abgedunkelt hinter dem Inhalt, Text und Header werden hell.'
				]}
			>
				<Section id="demo-default" title="Ton „default“" subtitle="Unterzeile">
					<p>Inhalt</p>
				</Section>
				<Section id="demo-alt" title="Ton „alt“" subtitle="Unterzeile" tone="alt">
					<p>Inhalt</p>
				</Section>
				<Section
					id="demo-unpadded"
					title="Ohne Padding"
					subtitle="Ohne Innenabstand"
					tone="alt"
					padded={false}
				>
					<p>Inhalt ohne Innenabstand.</p>
				</Section>
				<Section id="demo-primary" title="Ton „primary“" subtitle="Unterzeile" tone="primary">
					<p>Inhalt</p>
				</Section>
				<Section
					id="demo-background"
					title="Mit Hintergrundbild"
					subtitle="Abgedunkelt, Text hell"
					background={{ type: 'image', src: demoBackground }}
				>
					<p>Inhalt</p>
				</Section>
			</Demo>

			<Demo
				id="page-template"
				name="PageTemplate"
				file="PageTemplate.svelte"
				class="p-0"
				expect={[
					'Überschrift (h1) und Fließtext im Prose-Stil.',
					'Setzt <title> und Meta-Beschreibung (hier überschrieben vom Seitentitel).'
				]}
			>
				<PageTemplate title="Beispielseite" description="Beschreibung">
					<p>Ein Absatz mit <a href="#page-template">Link</a> und <strong>fettem Text</strong>.</p>
					<h2>Zwischenüberschrift</h2>
					<ul>
						<li>Listenpunkt</li>
						<li>Listenpunkt</li>
					</ul>
				</PageTemplate>
			</Demo>

			<Demo
				id="gradient-blur"
				name="GradientBlur"
				file="GradientBlur.svelte"
				expect={[
					'Unschärfe ist an der gewählten Kante am stärksten und läuft weich aus.',
					'Ein-/Ausblenden ist animiert (ohne Animation bei „Bewegung reduzieren“).'
				]}
			>
				{#snippet controls()}
					<Button size="sm" onclick={() => (blurActive = !blurActive)}>
						{blurActive ? 'Ausblenden' : 'Einblenden'}
					</Button>
					<label>
						Kante
						<select bind:value={blurSide} class={select}>
							{#each ['top', 'bottom', 'left', 'right'] as s (s)}<option>{s}</option>{/each}
						</select>
					</label>
				{/snippet}
				<div class="relative h-48 overflow-hidden rounded-lg bg-surface-alt p-4 text-lg">
					{#each { length: 8 }, i (i)}
						<p>Zeile {i + 1}: Dieser Text wird unscharf, wenn der Blur aktiv ist.</p>
					{/each}
					<GradientBlur side={blurSide} blur={8} active={blurActive} />
				</div>
			</Demo>

			<Demo
				id="scroll-scene"
				name="ScrollScene"
				file="ScrollScene.svelte"
				class="p-0"
				expect={[
					'Beim Scrollen bleibt die Bühne stehen, bis die Strecke durchgescrollt ist.',
					'Die Karte fährt per CSS (--progress) von unten über den Text.',
					'Die Überschrift wird per GSAP-Timeline kleiner und blasser.',
					'Fortschritt läuft von 0 bis 1 und passt zur Bewegung; „Strecke“ ändert die Dauer.',
					'Bei „Bewegung reduzieren“: nur eine Bildschirmhöhe, Endzustand sichtbar.'
				]}
			>
				{#snippet controls()}
					<label>
						Strecke
						<select bind:value={sceneLength} class={select}>
							{#each [1, 2, 3] as n (n)}<option value={n}>{n} Bildschirme</option>{/each}
						</select>
					</label>
					<span class="font-mono tabular-nums">progress: {sceneProgress.toFixed(2)}</span>
					<a href="/_components/scroll-scene" class="ml-auto text-primary-600 hover:underline">
						Ausführliche Demo →
					</a>
				{/snippet}
				<ScrollScene
					length={sceneLength}
					bind:progress={sceneProgress}
					stageClass="bg-surface-alt"
					timeline={sceneTimeline}
				>
					<div class="grid place-items-center p-8">
						<h3 data-scene-title class="text-center text-5xl font-bold tracking-tight">
							Inhalt unten
						</h3>
					</div>
					<div
						class="z-10 m-6 self-end rounded-2xl bg-linear-to-br from-amber-400 to-sky-500 p-8 text-white shadow-xl will-change-transform sm:m-12"
						style="height: 70%; translate: 0 calc((1 - var(--progress)) * 110%);"
					>
						<p class="text-2xl font-semibold">Ebene oben</p>
						<p class="mt-2 max-w-sm">Fährt mit <code>--progress</code> über den Inhalt.</p>
					</div>
				</ScrollScene>
			</Demo>
		</section>

		<!-- UI -->
		<section id="ui" class="scroll-mt-24 space-y-6">
			{@render groupHeading('ui')}

			<Demo
				id="button"
				name="Button"
				file="Button.svelte"
				expect={[
					'Alle Varianten und Größen haben einen Hover-Zustand.',
					'Klicks erhöhen den Zähler, „disabled“ nicht.',
					'Mit href wird ein Link gerendert.',
					'Mit iconStart/iconEnd ist der Innenabstand auf der Icon-Seite 4 px kleiner – Text und Icon wirken mittig.',
					'scale skaliert Schrift, Abstände, Icon und Radius gemeinsam; die Proportionen bleiben gleich.',
					'Breite per Klasse (w-full, w-64) frei wählbar, Inhalt bleibt mittig.'
				]}
			>
				{#snippet controls()}
					<span>Klicks: <strong>{clicks}</strong></span>
				{/snippet}
				<div class="grid gap-3 sm:grid-cols-[6rem_1fr] sm:items-center">
					{#each ['primary', 'secondary', 'ghost'] as const as variant (variant)}
						<span class="font-mono text-xs text-ink-muted">{variant}</span>
						<div class="flex flex-wrap items-center gap-3">
							<Button {variant} onclick={() => clicks++}>Mittel</Button>
							<Button {variant} size="sm" onclick={() => clicks++}>Klein</Button>
							<Button {variant} disabled onclick={() => clicks++}>disabled</Button>
						</div>
					{/each}
					<span class="font-mono text-xs text-ink-muted">href</span>
					<div><Button href="#button" variant="secondary">Als Link</Button></div>
					<span class="font-mono text-xs text-ink-muted">icon</span>
					<div class="flex flex-wrap items-center gap-3">
						<Button iconEnd={ArrowRight}>Weiter</Button>
						<Button size="sm" iconEnd={ArrowRight}>Weiter</Button>
						<Button variant="secondary" iconStart={ArrowLeft}>Zurück</Button>
						<Button variant="secondary" size="sm" iconStart={ArrowLeft}>Zurück</Button>
					</div>
					<span class="font-mono text-xs text-ink-muted">lg</span>
					<div class="flex flex-wrap items-center gap-3">
						<Button size="lg" iconEnd={ArrowRight}>Groß</Button>
						<Button size="lg" variant="secondary">Groß</Button>
					</div>
					<span class="font-mono text-xs text-ink-muted">scale</span>
					<div class="flex flex-wrap items-center gap-3">
						{#each [0.75, 1, 1.25, 1.5] as scale (scale)}
							<Button {scale} iconEnd={ArrowRight}>× {scale}</Button>
						{/each}
					</div>
					<span class="font-mono text-xs text-ink-muted">width</span>
					<div class="grid gap-3">
						<Button class="w-full" iconEnd={ArrowRight}>w-full</Button>
						<Button class="w-64" variant="secondary">w-64</Button>
						<Button class="[--btn-px:3em]" variant="secondary" iconEnd={ArrowRight}>
							--btn-px: 3em
						</Button>
					</div>
				</div>
			</Demo>

			<Demo
				id="modal"
				name="Modal"
				file="overlay/Modal.svelte"
				expect={[
					'Öffnet und schließt animiert in jeder Größe und Position.',
					'Schließen per X, Esc, Klick daneben und Footer-Button.',
					'Ist „schließbar“ aus, geht es nur über den Footer-Button.',
					'Danach liegt der Fokus wieder auf dem auslösenden Button.',
					'Öffnen per overlay.open("test-modal") funktioniert ebenso.'
				]}
			>
				{#snippet controls()}
					<label>
						Größe
						<select bind:value={modalSize} class={select}>
							{#each ['sm', 'md', 'lg', 'xl', 'full'] as s (s)}<option>{s}</option>{/each}
						</select>
					</label>
					<label>
						Position
						<select bind:value={placement} class={select}>
							{#each ['center', 'bottom', 'left', 'right'] as p (p)}<option>{p}</option>{/each}
						</select>
					</label>
					<label class="flex items-center gap-1.5">
						<input type="checkbox" bind:checked={dismissible} /> schließbar
					</label>
				{/snippet}
				<div class="flex flex-wrap gap-3">
					<Button onclick={() => (modalOpen = true)}>Öffnen (bind:open)</Button>
					<Button variant="secondary" onclick={() => overlay.open('test-modal')}>
						Öffnen (overlay)
					</Button>
				</div>
				<Modal
					bind:open={modalOpen}
					size={modalSize}
					{placement}
					{dismissible}
					title="Test-Modal"
					description="Größe: {modalSize}, Position: {placement}"
				>
					<p>Inhalt des Modals.</p>
					{#snippet footer({ close })}
						<Button onclick={close}>Schließen</Button>
					{/snippet}
				</Modal>
				<Modal id="test-modal" title="Modal über overlay">
					<p>Geöffnet über die ID.</p>
				</Modal>
			</Demo>

			<Demo
				id="accordion"
				name="Accordion"
				file="accordion/"
				expect={[
					'Einzelmodus: Öffnen eines Eintrags schließt den anderen.',
					'Mehrfachmodus: mehrere Einträge gleichzeitig offen.',
					'Der Button steuert Eintrag A von außen (bind:open).',
					'Eingabe in Eintrag A bleibt nach Zu- und Aufklappen erhalten.',
					'„Deaktiviert“ lässt sich nicht öffnen.'
				]}
			>
				{#snippet controls()}
					<Button size="sm" variant="secondary" onclick={() => (accordionOpen = !accordionOpen)}>
						Eintrag A {accordionOpen ? 'schließen' : 'öffnen'}
					</Button>
				{/snippet}
				<div class="grid gap-8 md:grid-cols-2">
					<div>
						<p class="mb-2 font-mono text-xs text-ink-muted">einzeln</p>
						<Accordion>
							<AccordionItem title="Eintrag A" bind:open={accordionOpen}>
								<input class="rounded-md border border-ink/20 p-1" placeholder="Eingabe bleibt" />
							</AccordionItem>
							<AccordionItem title="Eintrag B">Inhalt B</AccordionItem>
							<AccordionItem title="Deaktiviert" disabled>Nicht erreichbar</AccordionItem>
						</Accordion>
					</div>
					<div>
						<p class="mb-2 font-mono text-xs text-ink-muted">multiple</p>
						<Accordion multiple>
							<AccordionItem title="Mehrfach 1">Inhalt 1</AccordionItem>
							<AccordionItem title="Mehrfach 2">Inhalt 2</AccordionItem>
							<AccordionItem title="Mehrfach 3">Inhalt 3</AccordionItem>
						</Accordion>
					</div>
				</div>
			</Demo>

			<Demo
				id="tabs"
				name="Tabs"
				file="tabs/"
				expect={[
					'Wechsel per Klick, ←/→ und Pos1/Ende; „Deaktiviert“ wird übersprungen.',
					'Beide Varianten sind gekoppelt (bind:value).',
					'Eingabe in Tab 1 geht beim Wechsel verloren, in Tab 2 bleibt sie (keepMounted).'
				]}
			>
				{#snippet controls()}
					<span>Aktiver Wert: <code>{tab}</code></span>
				{/snippet}
				<div class="grid gap-8 md:grid-cols-2">
					{#each ['underline', 'pill'] as const as variant (variant)}
						<div>
							<p class="mb-2 font-mono text-xs text-ink-muted">{variant}</p>
							<Tabs {variant} bind:value={tab}>
								<TabList aria-label="Test-Tabs {variant}">
									<Tab value="eins">Tab 1</Tab>
									<Tab value="zwei">Tab 2</Tab>
									<Tab value="drei" disabled>Deaktiviert</Tab>
								</TabList>
								<TabPanel value="eins">
									<input
										class="mt-3 rounded-md border border-ink/20 p-1"
										placeholder="neu gemountet"
									/>
								</TabPanel>
								<TabPanel value="zwei" keepMounted>
									<input
										class="mt-3 rounded-md border border-ink/20 p-1"
										placeholder="keepMounted"
									/>
								</TabPanel>
							</Tabs>
						</div>
					{/each}
				</div>
			</Demo>
		</section>

		<!-- Inhalte -->
		<section id="inhalte" class="scroll-mt-24 space-y-6">
			{@render groupHeading('inhalte')}

			<Demo
				id="project-card"
				name="ProjectCard"
				file="projects/ProjectCard.svelte"
				expect={['Titel, Kunde · Jahr und Bild bzw. Initialen.', 'Klick führt zur Detailseite.']}
			>
				{#if data.projects.length > 0}
					<div class="max-w-sm"><ProjectCard project={data.projects[0]} /></div>
				{:else}
					<p class="text-ink-muted">Keine Referenzen in content/projects.</p>
				{/if}
			</Demo>

			<Demo
				id="project-grid"
				name="ProjectGrid"
				file="projects/ProjectGrid.svelte"
				expect={['Alle veröffentlichten Referenzen, responsiv im Raster.']}
			>
				<ProjectGrid projects={data.projects} />
			</Demo>

			<Demo
				id="price-card"
				name="PriceCard"
				file="pricing/PriceCard.svelte"
				expect={[
					'Hervorgehobene Karte mit Ring, Badge und gefülltem Button.',
					'Preis „24,5 €“ korrekt formatiert, Merkmale mit Häkchen.'
				]}
			>
				<div class="grid gap-6 sm:grid-cols-2">
					<PriceCard
						name="Normal"
						description="Ohne Hervorhebung"
						price={19}
						interval="month"
						features={['Merkmal 1', 'Merkmal 2']}
						cta={{ label: 'Zum Kontakt', href: '/kontakt' }}
					/>
					<PriceCard
						name="Hervorgehoben"
						description="Mit Badge"
						price={24.5}
						interval="month"
						note="Hinweiszeile"
						features={['Merkmal 1', 'Merkmal 2']}
						badge="Beliebt"
						highlighted
						cta={{ label: 'Zum Kontakt', href: '/kontakt' }}
					/>
				</div>
			</Demo>

			<Demo
				id="pricing-table"
				name="PricingTable"
				file="pricing/PricingTable.svelte"
				expect={[
					'Umschalter wechselt zwischen Monats- und Jahrespreisen.',
					'Jährlich-Reiter zeigt die maximale Ersparnis.',
					'Der Wert über bind:billing folgt dem Umschalter.'
				]}
			>
				{#snippet controls()}
					<span>billing: <code>{billing}</code></span>
				{/snippet}
				<PricingTable plans={data.plans} bind:billing />
			</Demo>

			<Demo
				id="faq"
				name="Faq"
				file="Faq.svelte"
				expect={[
					'Fragen aus content/faqs, immer nur eine offen.',
					'Einträge mit block: projects zeigen Referenzkarten.'
				]}
			>
				<Faq faqs={data.faqs} />
			</Demo>
		</section>

		<!-- Consent & Embeds -->
		<section id="consent" class="scroll-mt-24 space-y-6">
			{@render groupHeading('consent')}

			<Demo
				id="consent-status"
				name="Consent-Status"
				file="#lib/consent/consent.svelte.ts"
				expect={[
					'Die Buttons ändern den Status sofort, die Embeds unten reagieren.',
					'„Cookie-Einstellungen“ öffnet das Banner in der Übersicht.',
					'Nach Neuladen bleibt die Auswahl erhalten (localStorage).'
				]}
			>
				{#snippet controls()}
					<Button size="sm" onclick={() => consent.acceptAll()}>Alle akzeptieren</Button>
					<Button size="sm" variant="secondary" onclick={() => consent.rejectAll()}>
						Alle ablehnen
					</Button>
					<ConsentSettingsLink />
				{/snippet}
				<ul class="grid gap-2 sm:grid-cols-2">
					{#each consentServices as service (service.id)}
						{@const allowed = consent.has(service.id)}
						<li
							class="flex items-center justify-between rounded-lg border border-ink/10 px-3 py-2 text-sm"
						>
							<span>{service.name}</span>
							<span
								class="rounded-full px-2 py-0.5 text-xs font-medium {allowed
									? 'bg-green-100 text-green-800'
									: 'bg-red-100 text-red-800'}"
							>
								{allowed ? 'erlaubt' : 'gesperrt'}
							</span>
						</li>
					{/each}
				</ul>
			</Demo>

			<Demo
				id="consent-settings"
				name="ConsentSettings"
				file="consent/ConsentSettings.svelte"
				expect={[
					'Kategorie-Schalter setzen alle Dienste darin, gemischt wird angezeigt.',
					'Speichern übernimmt die Auswahl in den Status oben.'
				]}
			>
				<ConsentSettings />
			</Demo>

			<p class="text-sm text-ink-muted">
				Für alle Embeds gilt: Ohne Zustimmung nur Platzhalter und keine Anfrage an Dritte (im
				Netzwerk-Tab prüfen). „Einmal laden“ gilt nur bis zum Neuladen.
			</p>

			<div class="grid gap-6 xl:grid-cols-2">
				<Demo
					id="youtube"
					name="YouTube"
					file="embeds/YouTube.svelte"
					expect={['Lädt über youtube-nocookie.com.']}
				>
					<YouTube id="aqz-KE-bpKQ" title="Big Buck Bunny" />
				</Demo>
				<Demo
					id="google-map"
					name="GoogleMap"
					file="embeds/GoogleMap.svelte"
					expect={['Zeigt das Brandenburger Tor.']}
				>
					<GoogleMap query="Brandenburger Tor, Berlin" />
				</Demo>
				<Demo
					id="osm-map"
					name="OsmMap"
					file="embeds/OsmMap.svelte"
					expect={['Karte mit Marker am Brandenburger Tor.']}
				>
					<OsmMap lat={52.5163} lon={13.3777} />
				</Demo>
				<Demo
					id="iframe"
					name="IFrame"
					file="embeds/IFrame.svelte"
					expect={['Unbekannter Anbieter: Platzhalter nennt den Host, nur „einmal laden“.']}
				>
					<IFrame src="https://example.org" title="example.org" />
				</Demo>
				<Demo
					id="embed-gate"
					name="EmbedGate"
					file="embeds/EmbedGate.svelte"
					expect={['Eigener Inhalt erscheint, sobald YouTube erlaubt ist.']}
				>
					<EmbedGate service="youtube" name="Testinhalt">
						<div class="grid h-full place-items-center bg-primary-50 p-4">
							Freigeschaltet (hängt an der YouTube-Zustimmung).
						</div>
					</EmbedGate>
				</Demo>
			</div>
		</section>

		<!-- Recht -->
		<section id="recht" class="scroll-mt-24 space-y-6">
			{@render groupHeading('recht')}

			<div class="grid gap-6 md:grid-cols-2">
				<Demo
					id="address"
					name="Address"
					file="legal/Address.svelte"
					expect={['Anschrift aus site.owner.']}
				>
					<Address name={site.owner.name} address={site.owner.address} />
				</Demo>
				<Demo
					id="draft-notice"
					name="DraftNotice"
					file="legal/DraftNotice.svelte"
					expect={['Nur sichtbar, solange legal.draft gesetzt ist.']}
				>
					<DraftNotice />
				</Demo>
			</div>

			<Demo
				id="imprint"
				name="Imprint"
				file="legal/Imprint.svelte"
				class="max-h-[32rem] overflow-y-auto p-5"
				expect={['Vollständiges Impressum aus der Site-Konfiguration.']}
			>
				<div class="prose max-w-3xl" data-lenis-prevent><Imprint /></div>
			</Demo>

			<Demo
				id="privacy-policy"
				name="PrivacyPolicy"
				file="legal/PrivacyPolicy.svelte"
				class="max-h-[32rem] overflow-y-auto p-5"
				expect={[
					'Listet nur die aktiven Dienste (im Dev-Modus inkl. YouTube und Karten).',
					'Der Link zu den Cookie-Einstellungen öffnet das Banner.'
				]}
			>
				<div class="prose max-w-3xl" data-lenis-prevent><PrivacyPolicy /></div>
			</Demo>
		</section>
	</div>
</div>
