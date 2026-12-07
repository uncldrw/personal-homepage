# White-Label-Template

## Was pro Website angepasst wird

- `src/lib/config/site.ts`: Name, URL, Navigation, Inhaber (Impressum), Rechtliches, Dienste, Features. Wird beim Build mit Zod geprüft.
- `content/`: Inhalte als Markdown.
- `src/app.css`: Farben und Schriften (`@theme`-Tokens).

Alles andere unter `src/lib` ist Template-Kern.

## Dienste und Consent

Alle eingebauten Dienste stehen in `src/lib/consent/registry.ts` mit Kategorie, Anbieter, Zweck, Daten, Rechtsgrundlage und Drittlandhinweis. Daraus entstehen automatisch Cookie-Banner, Einstellungsdialog (nach Kategorien, einzeln aufklappbar) und die passenden Abschnitte der Datenschutzerklärung.

Ein Dienst ist aktiv, wenn er

1. in `site.services.always` oder `site.services.enabled` steht,
2. eine seiner Komponenten irgendwo in `src/` verwendet wird (z. B. `<YouTube`),
3. ein iFrame in `src/` oder `content/` auf eine seiner `embeds`-Adressen zeigt, oder
4. über `site.fonts` eingeschaltet ist (Adobe Fonts),

und nicht in `site.services.disabled` steht. Die Erkennung macht das Vite-Plugin `vite/detect-services.ts`; iFrames mit unbekannter Adresse oder dynamischer `src` meldet es beim Build als Warnung. Das Banner erscheint nur, wenn mindestens ein aktiver Dienst eine Einwilligung braucht. Ändert sich die Liste dieser Dienste oder `site.consent.revision`, wird neu gefragt.

### Pro Website anpassen (`site.ts`)

```ts
services: {
	always: ['vercel', 'resend'],
	custom: [
		{
			id: 'vimeo',
			name: 'Vimeo',
			category: 'functional',
			requiresConsent: true,
			provider: { name: '…', address: '…', privacyUrl: 'https://…' },
			purpose: '…',
			data: '…',
			legalBasis: '…',
			embeds: ['player.vimeo.com/video']
		}
	],
	overrides: { googleMaps: { purpose: 'Eigener Text …' } }
},
consent: {
	banner: 'bar', // oder 'modal' (blockierend)
	categories: { functional: { label: 'Externe Inhalte' } }
},
fonts: {
	adobe: { kitId: 'abc1234', requiresConsent: true }
}
```

Dienste können über `assets` (Stylesheets, Skripte, Preconnects) Dateien mitbringen. `ServiceAssets` im Layout lädt sie erst, wenn die Einwilligung vorliegt; Dienste ohne Einwilligungspflicht werden direkt beim Rendern eingebunden. So hängt auch Adobe Fonts am Consent: bis zur Zustimmung greifen die Systemschriften aus den `--font-*`-Tokens.

Andere Skripte können auf `window.addEventListener('consent:change', (e) => e.detail.services)` hören.

## Embeds

```svelte
<script lang="ts">
	import { YouTube, GoogleMap, OsmMap, IFrame } from '#lib/components/embeds';
</script>

<YouTube id="VIDEO_ID" title="Titel" />
<GoogleMap query="Musterstraße 1, Musterstadt" />
<OsmMap lat={52.5163} lon={13.3777} />
<IFrame src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Titel" />
```

Ohne Einwilligung zeigen sie einen Platzhalter mit „Laden“ (nur diesmal) und „immer erlauben“.

Ganz normale `<iframe>`-Tags werden ebenfalls automatisch blockiert:

- in `.svelte`-Dateien schreibt der Preprocessor `vite/consent-iframes.ts` sie beim Kompilieren zu `IFrame` um (Ausnahme: `data-consent="off"`, z. B. für eigene Seiten; Adressen der eigenen Domain bleiben ohnehin ungeblockt),
- in Markdown unter `content/` macht `vite/rehype-consent-embeds.ts` daraus Platzhalter, die `consentEmbeds()` im Browser durch `IFrame` ersetzt.

Welcher Dienst dahintersteht, ergibt sich aus der Adresse (`embeds` in der Registry) oder aus `service="…"`. Für unbekannte Adressen gibt es nur „einmal laden“, bis der Dienst registriert ist.

## Referenzen

Projekte liegen als Markdown unter `content/projects/`, der Dateiname ist der Slug (`/referenzen/<dateiname>`).

```md
---
title: Online-Shop für Keramik
summary: Kurzbeschreibung für Karte, Teaser und Meta-Description.
client: Atelier Ton & Form
year: 2024
role: Entwicklung
tags: [Online-Shop, Performance]
cover: /projects/keramik.jpg
coverAlt: Startseite des Shops auf einem Smartphone
url: https://example.com
featured: true
order: 2
draft: false
---

Inhalt der Projektseite in Markdown.
```

- `/referenzen` zeigt alle Projekte (ohne `draft: true`), sortiert nach `order`, dann Jahr absteigend. Gibt es mehr als einen Tag, erscheint ein Filter nach Leistungen.
- Die Startseite zeigt die `featured`-Projekte in der Sektion mit `block: projects` (`limit` begrenzt die Anzahl). Ist kein Projekt `featured`, kommen die ersten nach `order`.
- `cover` ist ein Pfad unter `static/`. Ohne Bild zeigt die Karte die Initialen des Titels.
- Überschrift, Meta-Description und Einleitung der Übersicht stehen in `site.projects`.
- iFrames im Projekt-Markdown (YouTube, Maps, …) laufen wie überall unter `content/` durch das Consent-System.

## Overlays und Modals

```svelte
<script lang="ts">
	import { Modal, overlay } from '#lib/components/overlay';
	let open = $state(false);
</script>

<button onclick={() => (open = true)}>Öffnen</button>
<Modal bind:open title="Titel" description="Untertitel" size="md">
	Inhalt
	{#snippet footer({ close })}
		<button onclick={close}>Fertig</button>
	{/snippet}
</Modal>

<Modal id="menu" placement="right" title="Menü">…</Modal>
<button onclick={() => overlay.open('menu')}>Menü</button>
```

Basis ist das native `<dialog>`: Fokusfalle, Escape, Hintergrund inaktiv und Fokus-Rückgabe kommen vom Browser. Dazu: Scroll-Sperre bei offenen Overlays, Schließen per Klick auf den Hintergrund, `dismissible={false}` für Dialoge, die eine Entscheidung erzwingen, Größen `sm` bis `full`, Platzierung `center`, `bottom`, `left`, `right` und Ein-/Ausblendung per CSS (aus bei „reduzierter Bewegung“). Benannte Modals (`id`) lassen sich von überall über `overlay.open/close/toggle` steuern.

## Rechtstexte

`/impressum` und `/datenschutz` werden aus der Konfig und den aktiven Diensten erzeugt. Solange `site.legal.draft` `true` ist, steht ein Entwurfshinweis darüber. Die Texte sind Vorlagen und ersetzen keine Rechtsberatung.

## GSAP

```svelte
<script lang="ts">
	import { reveal, parallax, timeline, animate } from '#lib/motion';
</script>

<h1 {@attach reveal()}>Einblenden beim Scrollen</h1>
<ul {@attach reveal({ targets: 'li', stagger: 0.1 })}>…</ul>
<img {@attach parallax({ speed: 0.3 })} src="…" alt="" />
<div
	{@attach timeline((tl, el) => tl.from(el.children, { y: 20, autoAlpha: 0, stagger: 0.1 }), {
		scroll: true
	})}
>
	…
</div>
<div
	{@attach animate((el, { gsap }) =>
		gsap.to(el, { rotate: 360, repeat: -1, duration: 8, ease: 'none' })
	)}
>
	…
</div>
```

Alle Helfer räumen sich beim Entfernen des Elements selbst auf und laufen standardmäßig nur ohne „reduzierte Bewegung“ (`respectReducedMotion: false` schaltet das ab).
