# Persönliche Homepage

Schlanke Homepage mit **SvelteKit 3**, **Svelte 5 (Runes)**, **Tailwind CSS v4** und **Content Collections**. Inhalte sind Markdown-Dateien – für neue Seiten oder Sektionen muss kein Code angefasst werden.

## 1. Schnellstart

```bash
npm install
npm run dev       # Entwicklungsserver auf http://localhost:5173
npm run build     # Produktions-Build (prerendert alle Seiten außer /kontakt)
npm run preview   # Build lokal ansehen
```

Weitere Skripte: `npm run check` (Typen), `npm run lint` (Prettier + ESLint), `npm run format`.

## 2. Projektstruktur

```
content/pages/        Markdown-Unterseiten, jede Datei wird zu /<dateiname>
content/sections/     Sektionen der Startseite, sortiert nach `order`
src/app.css           Tailwind, Farben und Schriften (@theme)
src/app.html          HTML-Gerüst inkl. Adobe-Fonts-Einbindung
src/lib/config/       site.ts: Seitenname, Navigation, Kontaktdaten
src/lib/components/   Kleine, wiederverwendbare UI-Komponenten
src/lib/server/       Serverseitiger Code (Mail-Versand des Kontaktformulars)
src/routes/           Seiten: Startseite, [slug] für Markdown-Seiten, kontakt/
content-collections.ts  Schemas (Zod) für die Markdown-Inhalte
vite.config.ts        Vite- und SvelteKit-Konfiguration (inkl. Adapter)
```

> SvelteKit 3 liest keine `svelte.config.js` mehr. Die Konfiguration steht in `vite.config.ts` (`sveltekit({ ... })`). Interne Imports laufen über Subpath-Imports aus der `package.json`: `#lib/...` und `#content-collections`.

## 3. Inhalte pflegen

### Neue Unterseite anlegen

Datei `content/pages/ueber-uns.md` anlegen – sie ist danach unter `/ueber-uns` erreichbar:

```md
---
title: Über uns
description: Kurze Beschreibung für Suchmaschinen.
---

## Zwischenüberschrift

Text in **Markdown**.
```

### Neue Startseiten-Sektion anlegen

Datei `content/sections/05-referenzen.md` anlegen:

```md
---
id: referenzen
order: 5
title: Referenzen
subtitle: Was Kundinnen und Kunden sagen
tone: alt
cta:
  label: Jetzt anfragen
  href: /kontakt
---

> „Schnell, zuverlässig und unkompliziert.“
```

Die erste Sektion (kleinste `order`) bekommt automatisch die Hauptüberschrift `h1`.

### Frontmatter-Felder

**`content/pages`**

| Feld          | Typ    | Pflicht | Beschreibung                       |
| ------------- | ------ | ------- | ---------------------------------- |
| `title`       | string | ja      | Seitentitel (`h1` und `<title>`)   |
| `description` | string | ja      | Meta-Description für Suchmaschinen |

Die URL ergibt sich aus dem Dateinamen (`impressum.md` → `/impressum`).

**`content/sections`**

| Feld       | Typ                                   | Pflicht | Beschreibung                                 |
| ---------- | ------------------------------------- | ------- | -------------------------------------------- |
| `id`       | string                                | ja      | Anker der Sektion, z. B. `about` → `/#about` |
| `order`    | number                                | ja      | Reihenfolge auf der Startseite               |
| `title`    | string                                | ja      | Überschrift der Sektion                      |
| `subtitle` | string                                | nein    | Unterzeile unter der Überschrift             |
| `tone`     | `'default'` \| `'alt'` \| `'primary'` | nein    | Hintergrund: weiß, hellgrau oder Primärfarbe |
| `cta`      | `{ label: string, href: string }`     | nein    | Button unter dem Text                        |

Ein falsches oder fehlendes Feld bricht `npm run dev`/`npm run build` mit einer Zod-Fehlermeldung ab, die Datei und Feld nennt.

### Navigation & Kontaktdaten

Seitenname, Beschreibung, E-Mail-Adresse, Hauptnavigation und Footer-Links stehen zentral in `src/lib/config/site.ts`.

## 4. Komponenten

Alle Komponenten liegen in `src/lib/components/` und werden über `#lib/components/...` importiert.

- **`Container`** – begrenzt die Breite (`max-w-5xl`) und setzt seitlichen Abstand.
  ```svelte
  <Container>Inhalt</Container>
  ```
- **`Button`** – rendert `<a>`, wenn `href` gesetzt ist, sonst `<button>`. Varianten: `primary`, `secondary`, `ghost`.
  ```svelte
  <Button href="/kontakt" variant="secondary">Kontakt</Button>
  ```
- **`Section`** – Sektion mit optionalem Titel, Untertitel und Hintergrund (`tone`).
  ```svelte
  <Section id="about" title="Über mich" tone="alt">…</Section>
  ```
- **`PageTemplate`** – Vorlage für Unterseiten: setzt `<title>`, Meta-Description, `h1` und Typografie.
  ```svelte
  <PageTemplate title="Kontakt" description="So erreichst du mich.">…</PageTemplate>
  ```
- **`Header`** – Seitenname und Navigation aus `site.ts`, mobil mit Menü-Button.
  ```svelte
  <Header />
  ```
- **`Footer`** – Copyright und rechtliche Links aus `site.ts`.
  ```svelte
  <Footer />
  ```

### Icons

Icons kommen aus [`@lucide/svelte`](https://lucide.dev/icons/) (Übersicht aller Icons auf der Website). Jedes Icon ist eine eigene Svelte-Komponente; nur importierte Icons landen im Bundle. Größe und Farbe per Tailwind-Klassen – Icons erben `currentColor`.

```svelte
<script lang="ts">
	import { ArrowRight, Mail } from '@lucide/svelte';
</script>

<Button href="/kontakt">Kontakt <ArrowRight class="size-4" aria-hidden="true" /></Button>
<Mail class="size-5 text-primary-600" strokeWidth={1.5} aria-hidden="true" />
```

Rein dekorative Icons mit `aria-hidden="true"` markieren; steht ein Icon allein (z. B. Icon-Button), braucht das Element ein `aria-label` oder einen `sr-only`-Text.

## 5. Farben & Schriften anpassen

- **Farben und Schriftfamilien** stehen im `@theme`-Block in `src/app.css`. Im Code werden nur diese Tokens genutzt (`bg-primary-600`, `text-ink`, `bg-surface-alt` …) – eine Änderung dort ändert das ganze Branding. Darunter werden auch die Farben der Markdown-Typografie (`prose`) aus den Tokens abgeleitet.
- **Schriften** kommen aus dem Adobe-Fonts-Kit `kdy6rrp`, eingebunden in `src/app.html`. Fließtext nutzt `early-sans-variable` (`font-sans`), Überschriften `neulis-sans` (`font-display`).
- **Wichtig:** Im Adobe-Fonts-Webprojekt die Einstellung `font-display` auf **swap** stellen, damit Text sofort sichtbar ist, während die Schriften laden.

## 6. Kontaktformular

Das Formular unter `/kontakt` wird serverseitig mit Zod validiert (`src/routes/kontakt/+page.server.ts`) und funktioniert auch ohne JavaScript. Ein verstecktes Honeypot-Feld hält einfache Bots ab.

Der Versand passiert in `src/lib/server/contact.ts` über [Resend](https://resend.com). Die Mail geht an `CONTACT_TO_EMAIL`, mit der Adresse der anfragenden Person als Reply-To. Schlägt der Versand fehl, sieht die Person einen Hinweis mit der direkten E-Mail-Adresse.

Benötigte Umgebungsvariablen (definiert in `src/env.ts`, Vorlage in `.env.example`):

| Variable             | Inhalt                                                                            |
| -------------------- | --------------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | API-Key aus dem Resend-Dashboard                                                  |
| `CONTACT_FROM_EMAIL` | Absender, z. B. `Kontaktformular <kontakt@deine-domain.de>` (verifizierte Domain) |
| `CONTACT_TO_EMAIL`   | Wohin die Anfragen gehen                                                          |

Lokal kommen die Werte in eine `.env`-Datei. Fehlt eine Variable, wird die Anfrage nur in der Server-Konsole ausgegeben.

## 7. Deployment

Das Projekt läuft auf **Vercel** (`@sveltejs/adapter-vercel`, Serverfunktion in Frankfurt `fra1`). Alle Seiten außer `/kontakt` werden beim Build als statisches HTML erzeugt, das Kontaktformular läuft als Serverless Function.

1. Repository in Vercel importieren (Framework wird erkannt, keine weiteren Build-Einstellungen nötig).
2. Unter _Settings → Environment Variables_ die drei Variablen aus Abschnitt 6 setzen.
3. Eigene Domain unter _Settings → Domains_ verbinden.

## 8. Vor dem Livegang

- [ ] Impressum (`content/pages/impressum.md`) vollständig ausfüllen und rechtlich prüfen
- [ ] Datenschutzerklärung (`content/pages/datenschutz.md`) ausfüllen und rechtlich prüfen
- [ ] Domain bei Resend verifizieren (DNS-Einträge für SPF/DKIM) und API-Key anlegen
- [ ] Umgebungsvariablen bei Vercel setzen und Kontaktformular einmal live testen
- [ ] Seitenname, Beschreibung und E-Mail in `src/lib/config/site.ts` anpassen
- [ ] Meta-Descriptions der Seiten prüfen
- [ ] Eigenes Favicon in `src/lib/assets/favicon.svg` ablegen
- [ ] Live-Domain im Adobe-Fonts-Webprojekt freigeben
- [ ] `font-display: swap` im Adobe-Fonts-Webprojekt aktivieren
