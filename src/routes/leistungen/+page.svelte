<script lang="ts">
	import { LifeBuoy, Monitor, RefreshCw, ShoppingBag } from '@lucide/svelte';
	import Button from '#lib/components/Button.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import Section from '#lib/components/Section.svelte';
	import PricingTable from '#lib/components/pricing/PricingTable.svelte';
	import { site } from '#lib/config/site.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const services = [
		{
			icon: Monitor,
			title: 'Neue Websites',
			text: 'Von der Visitenkarte bis zur umfangreichen Vereinsseite – schnell, barrierearm und suchmaschinenfreundlich.',
			points: ['Konzept & Seitenstruktur', 'Individuelles Design', 'Pflegbare Inhalte']
		},
		{
			icon: RefreshCw,
			title: 'Relaunch',
			text: 'Bestehende Seiten modernisieren, ohne Inhalte und Rankings zu verlieren.',
			points: ['Analyse der alten Seite', 'Weiterleitungen für alle URLs', 'Messbar schneller']
		},
		{
			icon: ShoppingBag,
			title: 'Online-Shops',
			text: 'Schlanke Shops für kleine Sortimente mit sicherer Zahlungsabwicklung.',
			points: ['Produktverwaltung', 'Zahlung per PayPal & Karte', 'Rechtssichere Checkout-Seiten']
		},
		{
			icon: LifeBuoy,
			title: 'Betreuung',
			text: 'Hosting, Updates und Änderungen in festen Paketen – monatlich oder jährlich.',
			points: ['Feste Ansprechzeiten', 'Backups & Monitoring', 'Planbare Kosten']
		}
	];
</script>

<svelte:head>
	<title>Leistungen & Preise · {site.name}</title>
	<meta
		name="description"
		content="Websites, Relaunches, Online-Shops und Betreuungspakete von {site.name} – mit transparenten Preisen."
	/>
</svelte:head>

<Section
	id="intro"
	title="Leistungen & Preise"
	subtitle="Alles, was deine Website braucht – aus einer Hand."
	tone="primary"
	headingLevel={1}
>
	<p class="max-w-2xl text-lg text-primary-100">
		Ob neue Website, Relaunch oder laufende Betreuung: Du bekommst klare Leistungen, feste
		Ansprechpartner und Preise ohne Kleingedrucktes.
	</p>
</Section>

<Section id="angebot" title="Was ich anbiete">
	<ul class="grid gap-6 sm:grid-cols-2">
		{#each services as service (service.title)}
			<li class="rounded-2xl bg-surface p-8 ring-1 ring-ink/10">
				<service.icon class="size-8 text-primary-600" aria-hidden="true" />
				<h3 class="mt-5 text-xl font-semibold">{service.title}</h3>
				<p class="mt-2 text-ink-muted">{service.text}</p>
				<ul class="mt-5 space-y-1.5 text-sm">
					{#each service.points as point (point)}
						<li class="flex items-center gap-2">
							<span class="size-1.5 rounded-full bg-primary-600" aria-hidden="true"></span>
							{point}
						</li>
					{/each}
				</ul>
			</li>
		{/each}
	</ul>
</Section>

<Section
	id="pakete"
	title="Betreuungspakete"
	subtitle="Hosting, Updates und Änderungen – zum festen Preis."
	tone="alt"
>
	<PricingTable plans={data.plans} />
	<p class="mt-8 text-center text-sm text-ink-muted">
		Alle Preise zzgl. gesetzlicher MwSt. Individuelle Pakete auf Anfrage.
	</p>
</Section>

<Section id="faq" title="Häufige Fragen" subtitle="Nicht dabei? Frag mich einfach.">
	<Faq faqs={data.faqs} class="max-w-3xl" />
</Section>

<Section id="kontakt" title="Bereit für dein Projekt?" tone="primary">
	<p class="max-w-2xl text-lg text-primary-100">
		Erzähl mir von deinem Vorhaben – ich melde mich innerhalb von zwei Werktagen mit einer ersten
		Einschätzung.
	</p>
	<div class="mt-8">
		<Button href="/kontakt" variant="secondary">Kostenloses Erstgespräch</Button>
	</div>
</Section>
