# Prompt: SvelteKit-Homepage mit Content-System

> Diesen Prompt komplett in eine neue Claude-Code-Session im Ordner `personal-homepage` kopieren.

---

## Rolle & Ziel

Du bist ein erfahrener SvelteKit-Entwickler. Setze im aktuellen Verzeichnis (`personal-homepage`, enthält nur diese `PROMPT.md` – bitte behalten) eine **schlanke, schnelle und leicht erweiterbare** persönliche Homepage auf.

Leitprinzip: **So einfach wie möglich.** Wenige Dateien, kleine Komponenten, keine Abstraktion auf Vorrat. Jemand, der Svelte gerade lernt, soll jede Datei in unter einer Minute verstehen.

---

## Tech-Stack (genau diesen verwenden)

| Bereich | Wahl |
|---|---|
| Framework | **SvelteKit** (aktuelle stabile Version) mit **Svelte 5 Runes** (`$props`, `$state`, `$derived`, Snippets statt Slots) |
| Sprache | **TypeScript** |
| Styling | **Tailwind CSS v4** über `@tailwindcss/vite`, Konfiguration CSS-first via `@theme` in `src/app.css` (keine `tailwind.config.js`) |
| Markdown-Styling | `@tailwindcss/typography` (via `@plugin` in `app.css`) |
| Schriften | **Adobe Fonts** (Typekit-Kit `kdy6rrp`), siehe Abschnitt „Schriften“ |
| Content-System | **Content Collections** (`@content-collections/core`, `@content-collections/vite`, `@content-collections/markdown`, `zod`) |
| Adapter | `@sveltejs/adapter-auto` |
| Paketmanager | npm |

Projekt mit `npx sv create` anlegen (Template „minimal“, TypeScript, Tailwind-Add-on, Prettier + ESLint).

**Keine weiteren Abhängigkeiten** (keine UI-Libraries, keine Icon-Packs, kein Formular-Framework). Icons bei Bedarf als Inline-SVG.

Bevor du Content Collections einrichtest: **Lies die aktuelle Doku** zur SvelteKit-Einrichtung (https://content-collections.dev/docs/quickstart/svelte-kit). Wichtig: Den Alias `content-collections` → `./.content-collections/generated` in `svelte.config.js` unter `kit.alias` eintragen, **nicht** direkt in `tsconfig.json` (SvelteKit generiert die tsconfig-Pfade selbst). `.content-collections` in `.gitignore` aufnehmen.

---

## Projektstruktur (Zielzustand)

```
content/
├── pages/                     # Jede .md-Datei = eigene Unterseite unter /<slug>
│   ├── impressum.md
│   └── datenschutz.md
└── sections/                  # Sektionen der Startseite, sortiert nach `order`
    ├── 01-hero.md
    ├── 02-about.md
    ├── 03-projects.md
    └── 04-cta.md
src/
├── app.css                    # Tailwind-Import, @theme mit Custom-Farben & Fonts
├── app.html
├── lib/
│   ├── config/site.ts         # Seitenname, Navigation, Kontaktdaten – zentrale Stelle
│   └── components/
│       ├── Button.svelte
│       ├── Header.svelte
│       ├── Footer.svelte
│       ├── Container.svelte
│       ├── Section.svelte
│       └── PageTemplate.svelte
└── routes/
    ├── +layout.svelte         # Haupt-Template: Header · <main> · Footer
    ├── +layout.ts             # export const prerender = true
    ├── +page.svelte           # Startseite: rendert alle Sektionen aus content/sections
    ├── +page.ts
    ├── [slug]/                # Generische Markdown-Unterseiten (Impressum, Datenschutz, …)
    │   ├── +page.svelte
    │   └── +page.ts
    └── kontakt/               # Kontaktformular mit Form Actions
        ├── +page.svelte
        └── +page.server.ts
content-collections.ts
README.md
```

---

## Farben & Design-Tokens (Tailwind v4)

In `src/app.css` per `@theme` **eigene semantische Farben** definieren, damit das Branding an genau einer Stelle geändert wird:

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme {
  --color-primary-50:  #eef6ff;
  --color-primary-100: #d9eaff;
  --color-primary-500: #2f6fed;
  --color-primary-600: #1f57d1;
  --color-primary-700: #1b47a8;

  --color-accent-500:  #f59e0b;

  --color-surface:     #ffffff;
  --color-surface-alt: #f5f7fa;
  --color-ink:         #0f172a;
  --color-ink-muted:   #475569;

  --font-sans:    "early-sans-variable", ui-sans-serif, system-ui, sans-serif;
  --font-display: "neulis-sans", ui-sans-serif, system-ui, sans-serif;
}
```

- Im Code **nur diese Tokens** verwenden (`bg-primary-600`, `text-ink`, `bg-surface-alt` …), keine Standardfarben wie `blue-500`.
- Fokus-Stil global: `focus-visible:outline-2 outline-primary-500 outline-offset-2`.
- Mobile-first, max. Inhaltsbreite über `Container` (`max-w-5xl mx-auto px-4`).
- Dark Mode wird **nicht** umgesetzt (kann später über die Tokens ergänzt werden).

---

## Schriften (Adobe Fonts)

Das Kit wird **genau einmal** in `src/app.html` im `<head>` eingebunden, vor `%sveltekit.head%`:

```html
<link rel="preconnect" href="https://use.typekit.net" crossorigin />
<link rel="preconnect" href="https://p.typekit.net" crossorigin />
<link rel="stylesheet" href="https://use.typekit.net/kdy6rrp.css" />
```

Das Kit enthält diese Familien:

| `font-family` | Gewichte | Verwendung |
|---|---|---|
| `early-sans-variable` | 300–900 (variabel), normal + italic | **Fließtext** → `--font-sans` (Default auf `body`) |
| `neulis-sans` | 100–900, normal + italic | **Überschriften** → `--font-display` |
| `neulis-neue` | 4 Schnitte | vorerst nicht verwenden |
| `neulis-sans-hairline`, `neulis-neue-hairline` | 100 | vorerst nicht verwenden |

- Alle Überschriften (`h1`–`h3`) global per `@layer base` auf `font-display` setzen, damit die Komponenten nichts davon wissen müssen.
- In `prose`-Bereichen die Überschriften ebenfalls auf `font-display` setzen (`prose-headings:font-display`).
- Die `.tk-*`-Hilfsklassen aus dem Kit **nicht** verwenden, nur die Tailwind-Utilities `font-sans` und `font-display`.
- Im Datenschutz-Platzhalter einen Abschnitt **„Adobe Fonts“** ergänzen. Die Schriften werden von Adobe-Servern geladen, dabei wird die IP-Adresse übertragen.

---

## Komponenten (bewusst minimal)

Jede Komponente: eine Datei, typisierte `$props()`, `children`-Snippet wo sinnvoll, **keine** internen Abhängigkeiten außer `Container`.

1. **`Button.svelte`**
   Props: `href?`, `variant: 'primary' | 'secondary' | 'ghost'` (Default `primary`), `type?`, `children`, `...rest`.
   Rendert `<a>`, wenn `href` gesetzt ist, sonst `<button>`. Varianten als einfaches Objekt-Mapping von Klassen.

2. **`Header.svelte`**
   Logo/Seitenname links, Navigation aus `site.ts` rechts. Mobil: Burger-Button mit `$state`, `aria-expanded`, `aria-controls`. Aktiver Link per `page.url.pathname` (`$app/state`) hervorgehoben, `aria-current="page"`.

3. **`Footer.svelte`**
   Copyright mit aktuellem Jahr, Links zu Impressum, Datenschutz, Kontakt (aus `site.ts`).

4. **`Container.svelte`**: nur Wrapper für Breite und Padding.

5. **`Section.svelte`**
   Props: `id?`, `title?`, `subtitle?`, `tone: 'default' | 'alt' | 'primary'`, `children`. Rendert `<section>` mit `aria-labelledby`, wenn ein Titel vorhanden ist.

6. **`PageTemplate.svelte`**: Vorlage für alle Unterseiten
   Props: `title`, `description?`, `children`. Setzt `<svelte:head>` (Title im Format `Seitentitel · Seitenname`, Meta-Description), rendert `h1` und den Inhalt in `prose`-Container.

---

## Content-System (Content Collections)

`content-collections.ts` definiert **zwei Collections** mit Zod-Schemas:

**`pages`**: `content/pages/*.md`
```
title: string
description: string
```
Transform: `html` via `compileMarkdown`, `slug` aus dem Dateinamen.

**`sections`**: `content/sections/*.md`
```
id: string            # Anker, z. B. "about"
order: number
title: string
subtitle?: string
tone?: 'default' | 'alt' | 'primary'
cta?: { label: string; href: string }
```
Transform: `html` via `compileMarkdown`.

Verwendung:
- **Startseite** importiert `allSections`, sortiert nach `order`, rendert je Eintrag `<Section>` + `{@html section.html}` + optional `<Button href={cta.href}>`.
- **`[slug]/+page.ts`** sucht die Seite in `allPages`, wirft sonst `error(404)`. `export const entries` liefert alle Slugs fürs Prerendering.
- Die Inhalte sind eigene Dateien im Repo, `{@html}` ist hier also unbedenklich. Das kurz im Code kommentieren.

**Ziel-DX:** Neue Unterseite = neue `.md`-Datei in `content/pages/`. Neue Sektion auf der Startseite = neue `.md`-Datei in `content/sections/`. Kein Code anfassen. Falsches Frontmatter führt zu einem klaren Zod-Fehler beim Build.

---

## Unterseiten

### Startseite `/`
Sektionen aus `content/sections`: **Hero** (Name, Kurzclaim, CTA „Kontakt aufnehmen“ → `/kontakt`), **Über mich**, **Projekte** (einfache Liste in Markdown), **CTA**. Platzhaltertexte auf Deutsch, kein Lorem Ipsum.

### Impressum `/impressum` und Datenschutz `/datenschutz`
Aus `content/pages/*.md`. Struktur eines Impressums nach **§ 5 DDG** mit klar markierten Platzhaltern (`[Vorname Nachname]`, `[Straße Nr.]`, …) und dem Hinweis oben: *„Platzhalter – vor Veröffentlichung rechtlich prüfen.“* Datenschutz ebenso als Platzhalter-Gerüst (Verantwortlicher, Kontaktformular, Hosting, Betroffenenrechte).

### Kontakt `/kontakt`
- `+page.server.ts` mit `export const prerender = false` und einer **Default Form Action**.
- Felder: Name, E-Mail, Nachricht, Checkbox „Ich habe die [Datenschutzerklärung](/datenschutz) gelesen“ (Pflicht), verstecktes **Honeypot**-Feld.
- Serverseitige Validierung mit **Zod**. Bei Fehlern `fail(400, { errors, values })` zurückgeben, damit Eingaben erhalten bleiben.
- Client: `use:enhance`. Fehlermeldungen pro Feld (`aria-invalid`, `aria-describedby`), Erfolgsmeldung nach dem Absenden. Funktioniert auch **ohne JavaScript**.
- Versand: Funktion `sendContactMessage()` in `src/lib/server/contact.ts`, aktuell nur `console.log` plus `// TODO: Mail-Provider anbinden (z. B. Resend, Postmark)`.
- Seite nutzt `PageTemplate`.

---

## README.md

Auf Deutsch, knapp, mit diesen Abschnitten:

1. **Schnellstart**: `npm install`, `npm run dev`, `npm run build`, `npm run preview`
2. **Projektstruktur**: Kurzbaum mit einem Satz pro Ordner
3. **Inhalte pflegen**:
   - Neue Unterseite anlegen (Beispiel-Datei mit Frontmatter)
   - Neue Startseiten-Sektion anlegen
   - **Tabelle aller Frontmatter-Felder** je Collection (Feld, Typ, Pflicht, Beschreibung)
   - Navigation & Kontaktdaten in `src/lib/config/site.ts` ändern
4. **Komponenten**: je Komponente ein Satz und ein Mini-Beispiel
5. **Farben & Schriften anpassen**: Verweis auf `@theme` in `app.css` und Adobe-Fonts-Kit in `app.html` (Kit-ID `kdy6rrp`). Hinweis: Im Adobe-Fonts-Webprojekt `font-display` auf **swap** stellen, damit der Text sofort sichtbar ist.
6. **Kontaktformular**: wie der Mail-Versand angebunden wird
7. **Deployment**: Hinweis auf `adapter-auto` (Vercel, Netlify, Cloudflare Pages). Das Kontaktformular braucht serverseitige Ausführung.
8. **Vor dem Livegang**: Checkliste (Impressum und Datenschutz ausfüllen, Mail-Provider, Meta-Daten, Favicon, Domain im Adobe-Fonts-Webprojekt freigeben, `font-display: swap` aktivieren)

---

## Regeln

- Svelte 5 Runes durchgängig, **keine** Legacy-Syntax (`export let`, `<slot>`, `$:`).
- Semantisches HTML (`header`, `nav`, `main`, `section`, `footer`), genau ein `h1` pro Seite, Skip-Link „Zum Inhalt springen“ im Layout.
- Alle sichtbaren Texte auf Deutsch, `<html lang="de">`.
- Keine Kommentare, die nur das Offensichtliche wiederholen.
- Keine Features, die nicht in diesem Prompt stehen (kein Blog, kein Cookie-Banner, kein Dark Mode). Die Struktur soll diese Erweiterungen aber später leicht machen.

---

## Abnahmekriterien (selbst prüfen, bevor du fertig meldest)

- [ ] `npm run check`: 0 Fehler, 0 Warnungen
- [ ] `npm run lint`: sauber
- [ ] `npm run build` erfolgreich. Alle Seiten außer `/kontakt` werden prerendert.
- [ ] Eine neue Datei `content/pages/test.md` erscheint ohne Code-Änderung unter `/test` (danach wieder löschen).
- [ ] Ein ungültiges Frontmatter-Feld bricht den Build mit verständlicher Fehlermeldung ab (testen, dann zurücksetzen).
- [ ] Kontaktformular: Fehlermeldungen bei leeren Feldern, Erfolgsmeldung bei gültigen Daten, auch mit deaktiviertem JavaScript.
- [ ] Mobile Navigation per Tastatur bedienbar.

Zum Schluss: kurze Zusammenfassung, welche Dateien angelegt wurden und was vor dem Livegang noch zu tun ist.
