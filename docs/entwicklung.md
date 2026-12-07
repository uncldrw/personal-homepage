# Entwicklung

Konventionen, Schritt-für-Schritt-Anleitungen und Fehlerbehebung für alle, die am Code arbeiten.

- [1. Konventionen](#1-konventionen)
- [2. How-tos](#2-how-tos)
- [3. Qualitätssicherung](#3-qualitätssicherung)
- [4. Fehlerbehebung](#4-fehlerbehebung)

---

## 1. Konventionen

### Svelte & TypeScript

- **Nur Runes**: `$props`, `$state`, `$derived`, `$effect`, `$bindable`, `$props.id()`. Keine Legacy-Syntax (`export let`, `<slot>`, `$:`, `createEventDispatcher`). Der Runes-Modus ist in `vite.config.ts` erzwungen.
- **Snippets statt Slots**: `children: Snippet`, benannte Snippets (`header`, `footer`) mit Parametern, z. B. `Snippet<[{ close: () => void }]>`.
- **Props immer typisieren** – als `type Props = {…}` direkt im `<script lang="ts">`, mit JSDoc für nicht offensichtliche Props.
- **Events als Props**: `onclick`, `onclose`, `onopen` statt `on:`.
- **DOM-Helfer als Attachments** (`{@attach fn()}`) statt Actions.
- **Zustand über Komponenten hinweg**: eine Klasse mit `$state`-Feldern in einer `*.svelte.ts`-Datei, exportiert als Singleton (siehe `consent`, `overlay`).
- **Imports** über `#lib/...` mit Dateiendung (`'#lib/config/site.ts'`). Innerhalb eines Ordners relativ (`'./Container.svelte'`).

### Styling

- **Nur Tokens** aus `@theme` (`bg-surface-alt`, `text-ink-muted`, `ring-primary-100`), keine Tailwind-Standardfarben, keine Hex-Werte im Markup. Siehe [Design-System](design-system.md).
- Klassen-Varianten als Objekt-Mapping (`const variants = { primary: '…' }`), zusammengesetzt mit Svelte-Klassen-Arrays.
- Komponenten-CSS (`<style>`) nur, wenn Tailwind es nicht ausdrücken kann (Masken, `@starting-style`, `::backdrop`).
- Zustände über ARIA stylen (`aria-pressed:`, `aria-invalid:`, `aria-[current=page]:`).

### Inhalte & Sprache

- Alle sichtbaren Texte **auf Deutsch**. Die Startseite duzt, Rechtstexte und Consent siezen.
- Keine Texte hartkodieren, die pro Kunde anders sind. Sie gehören in `site.ts` oder nach `content/`.

### Formatierung & Kommentare

- Prettier: Tabs, Single Quotes, kein Trailing Comma, 100 Zeichen. Tailwind-Klassen werden automatisch sortiert.
- Kommentare auf Deutsch und nur für das **Warum** (Browser-Eigenheiten, rechtliche Gründe, nicht offensichtliche Reihenfolgen), nicht für das Was.
- `{@html}` nur für eigene Markdown-Inhalte, mit Kommentar und `eslint-disable-next-line svelte/no-at-html-tags`.

---

## 2. How-tos

### Neue Komponente

1. Datei in `src/lib/components/` (oder Unterordner nach Thema) anlegen, PascalCase.
2. `type Props` definieren, `let { … }: Props = $props();`.
3. Nur Tokens verwenden. Fokus- und Hover-Zustand sowie `prefers-reduced-motion` mitdenken.
4. Bei Überschriften ein `headingLevel`-Prop anbieten.
5. Gehört sie zu einer Gruppe, im `index.ts` des Ordners exportieren.
6. In [Komponenten](komponenten.md) eintragen (Props-Tabelle, Beispiel).

### Neue Route

1. Ordner unter `src/routes/` anlegen, z. B. `leistungen/+page.svelte`.
2. Für Unterseiten `PageTemplate` verwenden. Für eigene Layouts `Container` + `<svelte:head>` mit `<title>{…} · {site.name}</title>` und Meta-Description.
3. Daten in `+page.ts` laden (wird prerendert). Server-Code (`+page.server.ts`) nur, wenn es wirklich nötig ist, dann `export const prerender = false`.
4. Bei dynamischen Segmenten `entries()` exportieren, damit alle Seiten prerendert werden.
5. Link in `site.nav` oder `site.footerLinks` ergänzen.

> Statt einer neuen Route reicht oft eine Markdown-Datei in `content/pages/`.

### Neuer Startseiten-Block (wie `block: projects`)

1. In `content-collections.ts` das Enum erweitern: `block: z.enum(['projects', 'testimonials']).optional()`.
2. In `src/routes/+page.ts` die Daten für den Block anhängen.
3. In `src/routes/+page.svelte` unter dem Markdown-Inhalt rendern.
4. In [Inhalte](inhalte.md#3-startseiten-sektionen-contentsections) dokumentieren.

### Neues Collection-Feld

1. Feld im Zod-Schema in `content-collections.ts` ergänzen (optional oder mit `.default()`, damit bestehende Dateien gültig bleiben).
2. `npm run dev` neu starten. Die Typen in `#content-collections` aktualisieren sich.
3. Feld in der Komponente verwenden und in [Inhalte](inhalte.md) dokumentieren.

### Neues `site.ts`-Feld

1. In `src/lib/config/schema.ts` zu `siteSchema` hinzufügen, mit `.optional()` oder `.default()`.
2. In `site.ts` setzen. Die Typen `SiteInput`/`SiteConfig` folgen automatisch.
3. In [Konfiguration](konfiguration.md) dokumentieren.

### Animation einbauen

```svelte
<script lang="ts">
	import { reveal } from '#lib/motion';
</script>

<div {@attach reveal({ targets: ':scope > *', stagger: 0.1 })}>…</div>
```

Keine eigenen `gsap.to`-Aufrufe ohne `animate()`. Sonst fehlen Aufräumen und die Prüfung auf `prefers-reduced-motion`.

### Dunkle Fläche mit hellem Header-Logo

```svelte
<div data-header-theme="dark" class="bg-overlay text-on-overlay">…</div>
```

---

## 3. Qualitätssicherung

Vor jedem Commit:

```bash
npm run format   # formatiert alles
npm run check    # svelte-check: 0 Fehler, 0 Warnungen
npm run lint     # Prettier-Prüfung + ESLint (type-checked)
npm run build    # prerendert alles außer /kontakt
```

Manuelle Prüfungen bei UI-Änderungen:

- [ ] Nur mit Tastatur bedienbar (Tab, Shift+Tab, Enter, Escape), Fokus immer sichtbar
- [ ] Menü öffnet und schließt, der Fokus kehrt zum Menü-Button zurück
- [ ] Mobil (375 px) und Desktop
- [ ] `prefers-reduced-motion` in den DevTools emulieren
- [ ] Kontaktformular mit und ohne JavaScript
- [ ] Banner im Build (`npm run preview`), nicht nur im Dev-Modus

Empfohlene VS-Code-Extensions stehen in `.vscode/extensions.json` (Svelte, Prettier, ESLint, Tailwind CSS IntelliSense).

---

## 4. Fehlerbehebung

| Symptom                                                                  | Ursache / Lösung                                                                                      |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `Validation failed on content/…`                                         | Frontmatter passt nicht zum Schema → [Inhalte §8](inhalte.md#10-fehlermeldungen-verstehen)             |
| `Ungültige Site-Konfiguration: …`                                        | Feld in `site.ts` fehlt oder hat das falsche Format                                                   |
| `Unbekannte Dienste in der Site-Konfiguration: x`                        | ID in `services.always/enabled` existiert nicht in Registry/`custom`                                  |
| `services.overrides: Unbekannter Dienst "x"`                             | Override für eine ID ohne Dienst                                                                      |
| `[detect-services] … iFrame von … gehört zu keinem registrierten Dienst` | Dienst unter `services.custom` mit passendem `embeds`-Muster anlegen                                  |
| `[detect-services] … iFrame mit dynamischer src`                         | `service="…"` angeben oder Dienst in `services.enabled` eintragen                                     |
| Banner erscheint bei jedem Aufruf                                        | Normal im Dev-Modus. Im Build nur bei neuer `consentVersion`                                          |
| Banner erscheint im Build gar nicht                                      | Kein aktiver Dienst braucht eine Einwilligung. Das ist so gewollt.                                    |
| Kontaktformular sagt „Danke“, es kommt aber keine Mail an                | Umgebungsvariablen fehlen → Server-Log prüfen                                                         |
| Kontaktformular zeigt den Versandfehler                                  | Resend-Key ungültig oder Absender-Domain nicht verifiziert → Server-Log zeigt `Resend: …`             |
| Schrift sieht nach Systemschrift aus                                     | Satoshi wird nicht geladen → [Roadmap](roadmap.md#bekannte-probleme)                                  |
| Typen von `#content-collections` fehlen                                  | Dev-Server oder `npm run check` einmal laufen lassen (erzeugt `.content-collections/`)                |
| Prettier formatiert Dateien in `static/` nicht                           | Gewollt, `/static/` steht in `.prettierignore`                                                        |
| Inhalt springt unter den Header                                          | Das erste Element in `<main>` setzt selbst ein `padding-top` und überschreibt damit den Header-Offset |
