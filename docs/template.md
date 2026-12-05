# White-Label-Template

## Was pro Website angepasst wird

- `src/lib/config/site.ts`: Name, URL, Navigation, Inhaber (Impressum), Rechtliches, Dienste, Features. Wird beim Build mit Zod geprüft.
- `content/`: Inhalte als Markdown.
- `src/app.css`: Farben und Schriften (`@theme`-Tokens).

Alles andere unter `src/lib` ist Template-Kern.

## Dienste und Consent

Alle externen Dienste stehen in `src/lib/consent/registry.ts` mit Kategorie, Anbieter, Zweck, Daten, Rechtsgrundlage und Drittlandhinweis. Daraus entstehen automatisch Cookie-Banner, Einstellungsdialog und die passenden Abschnitte der Datenschutzerklärung.

Ein Dienst ist aktiv, wenn er

1. in `site.services.always` oder `site.services.enabled` steht, oder
2. eine seiner Komponenten irgendwo in `src/` verwendet wird (das Vite-Plugin `vite/detect-services.ts` erkennt z. B. `<YouTube`),

und nicht in `site.services.disabled` steht. Das Banner erscheint nur, wenn mindestens ein aktiver Dienst eine Einwilligung braucht. Ändert sich die Liste dieser Dienste oder `site.consent.revision`, wird die Einwilligung neu abgefragt.

Neuer Dienst: Eintrag in `registry.ts` ergänzen, bei Embeds den Komponentennamen unter `components` eintragen und die Komponente mit `EmbedGate` bauen.

## Embeds

```svelte
<script lang="ts">
	import { YouTube, GoogleMap, OsmMap } from '#lib/components/embeds';
</script>

<YouTube id="VIDEO_ID" title="Titel" />
<GoogleMap query="Musterstraße 1, Musterstadt" />
<OsmMap lat={52.5163} lon={13.3777} />
```

Ohne Einwilligung zeigen sie einen Platzhalter mit „Laden“ (nur diesmal) und „immer erlauben“. Hinweis: Die Erkennung arbeitet mit den Komponentennamen. Wer eine Komponente umbenannt importiert, trägt den Dienst in `site.services.enabled` ein.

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
