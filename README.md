# vonjay. – Homepage & White-Label-Template

Schnelle, barrierearme und datenschutzfreundliche Website auf Basis von **SvelteKit 3**, **Svelte 5 (Runes)**, **Tailwind CSS v4** und **Content Collections**. Inhalte sind Markdown-Dateien, Einstellungen stehen in einer einzigen, typgeprüften Konfigurationsdatei. Cookie-Banner, Datenschutzerklärung und Impressum entstehen automatisch aus dem, was die Seite tatsächlich nutzt.

`SvelteKit 3` · `Svelte 5` · `TypeScript` · `Tailwind CSS 4` · `Content Collections` · `Zod 4` · `GSAP` · `Lucide` · `Resend` · `Vercel`

---

## Inhalt

1. [Ziel des Projekts](#1-ziel-des-projekts)
2. [Features](#2-features)
3. [Tech-Stack](#3-tech-stack)
4. [Schnellstart](#4-schnellstart)
5. [Projektstruktur](#5-projektstruktur)
6. [Neue Kundenseite in 10 Schritten](#6-neue-kundenseite-in-10-schritten)
7. [Dokumentation](#7-dokumentation)
8. [Vor dem Livegang](#8-vor-dem-livegang)
9. [Bekannte Probleme](#9-bekannte-probleme)
10. [Credits](#10-credits)

---

## 1. Ziel des Projekts

Das Repository hat **zwei Rollen**:

1. **Die eigene Website „vonjay.“** – Portfolio, Referenzen und Kontaktmöglichkeit.
2. **Ein White-Label-Template** für Kundenseiten von Vereinen, Selbstständigen und kleinen Unternehmen. Eine neue Kundenseite entsteht, indem man `site.ts`, die Farb-Tokens und die Markdown-Inhalte austauscht – der Rest (`src/lib`) ist gemeinsamer Template-Kern.

### Leitprinzipien

| Prinzip                        | Was das konkret heißt                                                                                                                          |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **So einfach wie möglich**     | Kleine Komponenten, keine Abstraktion auf Vorrat. Jede Datei soll in unter einer Minute verständlich sein.                                     |
| **Schnell**                    | Alle Seiten außer `/kontakt` werden beim Build als statisches HTML erzeugt. Kein Client-Framework-Overhead für Inhalte.                         |
| **Barrierearm**                | Semantisches HTML, genau ein `h1` pro Seite, Skip-Link, native `<dialog>`-Elemente, sichtbarer Fokus, `prefers-reduced-motion` wird respektiert. |
| **Datenschutz ab Werk**        | Externe Inhalte (YouTube, Karten, Fremd-Schriften) werden erst nach Einwilligung geladen. Ohne einwilligungspflichtige Dienste gibt es kein Banner. |
| **Inhalte ohne Code**          | Neue Seite, Sektion oder Referenz = neue `.md`-Datei. Falsches Frontmatter bricht den Build mit verständlicher Fehlermeldung ab.                |
| **Eine Quelle der Wahrheit**   | Name, Navigation, Inhaber, Dienste und Rechtliches stehen ausschließlich in `src/lib/config/site.ts` und werden beim Build mit Zod geprüft.      |

---

## 2. Features

**Inhalte**

- Startseite aus beliebig vielen Markdown-Sektionen (Reihenfolge, Hintergrund, Call-to-Action, eingebettete Referenzen)
- Freie Unterseiten aus Markdown (`/ueber-mich`, `/leistungen`, …)
- Referenzen/Projekte mit Übersicht, Filter nach Leistung, Detailseite mit Vor/Zurück-Navigation

**Datenschutz & Recht**

- Dienste-Registry (Vercel, Resend, Adobe Fonts, YouTube, Google Maps, OpenStreetMap + eigene)
- Automatische Erkennung genutzter Dienste beim Build (Komponenten, iFrames in Svelte und Markdown)
- Cookie-Banner (schwebende Leiste oder Modal) mit gleichwertigem „Ablehnen“, Einstellungen pro Kategorie und Dienst
- Consent-Platzhalter für jedes externe iFrame – auch für ganz normale `<iframe>`-Tags
- Impressum und Datenschutzerklärung werden aus Konfiguration und aktiven Diensten erzeugt

**UI**

- Überlagernder Header mit progressivem Blur und automatischer Hell/Dunkel-Umschaltung des Logos
- Vollbild-Menü als natives `<dialog>`
- Modal/Drawer-System mit benannten Overlays, Scroll-Sperre und CSS-Animationen
- GSAP-Helfer als Svelte-Attachments (`reveal`, `parallax`, `timeline`, `animate`)
- Kontaktformular mit Server-Validierung, Honeypot und Versand über Resend – funktioniert ohne JavaScript

**Entwickler-Erlebnis**

- Strikte TypeScript-Typen bis in die Markdown-Inhalte
- Prettier (inkl. Tailwind-Klassensortierung) und ESLint mit Type-Checking
- Subpath-Imports `#lib/...` und `#content-collections`

---

## 3. Tech-Stack

| Bereich         | Technologie                                          | Wofür                                                     |
| --------------- | ---------------------------------------------------- | --------------------------------------------------------- |
| Framework       | SvelteKit 3, Svelte 5 (Runes erzwungen)              | Routing, Prerendering, Form Actions                       |
| Sprache         | TypeScript 6 (strict)                                | Typen für Komponenten, Config und Inhalte                 |
| Styling         | Tailwind CSS 4 (`@theme` in `src/app.css`)           | Design-Tokens und Utility-Klassen                         |
| Typografie      | `@tailwindcss/typography`                            | Gestaltung der Markdown-Inhalte (`prose`)                 |
| Inhalte         | Content Collections + `@content-collections/markdown` | Markdown → typisierte Daten + HTML                        |
| Validierung     | Zod 4                                                | Frontmatter, `site.ts`, Kontaktformular, Umgebungsvariablen |
| Animation       | GSAP + ScrollTrigger                                 | Scroll- und Einblend-Animationen                          |
| Icons           | `@lucide/svelte`                                     | Einzeln importierte SVG-Icons                             |
| E-Mail          | Resend                                               | Versand des Kontaktformulars                              |
| Hosting         | Vercel (`@sveltejs/adapter-vercel`, Region `fra1`)   | Statisches HTML + eine Serverless Function                |

---

## 4. Schnellstart

Voraussetzung: **Node.js ≥ 22.17** (Vorgabe von SvelteKit 3; entwickelt mit Node 24) und npm. `.npmrc` setzt `engine-strict=true`, eine zu alte Node-Version bricht `npm install` also ab.

```bash
npm install
cp .env.example .env   # optional – ohne Werte wird das Kontaktformular nur geloggt
npm run dev            # http://localhost:5173
```

| Skript                | Was es tut                                                         |
| --------------------- | ------------------------------------------------------------------ |
| `npm run dev`         | Entwicklungsserver mit Hot Reload                                  |
| `npm run build`       | Produktions-Build; prerendert alle Seiten außer `/kontakt`         |
| `npm run preview`     | Den Build lokal ansehen                                            |
| `npm run check`       | Typprüfung mit `svelte-check`                                      |
| `npm run check:watch` | Typprüfung im Watch-Modus                                          |
| `npm run lint`        | Prettier-Prüfung + ESLint                                          |
| `npm run format`      | Alles mit Prettier formatieren                                     |

> **Im Dev-Modus** erscheint das Cookie-Banner bei jedem Seitenaufruf, und YouTube, Google Maps und OpenStreetMap gelten als aktiv – damit sich Banner und Einstellungen testen lassen. Im Build ist das nicht so.

---

## 5. Projektstruktur

```
content/
├── pages/                  Freie Unterseiten (Dateiname = URL), aktuell leer
├── sections/               Sektionen der Startseite, sortiert nach `order`
└── projects/               Referenzen (Dateiname = /referenzen/<slug>)
docs/                       Ausführliche Dokumentation (siehe Abschnitt 7)
src/
├── app.css                 Tailwind, Design-Tokens (@theme), Basis-Styles
├── app.html                HTML-Gerüst (lang="de")
├── env.ts                  Schema der Umgebungsvariablen
├── lib/
│   ├── assets/             Favicon
│   ├── config/             site.ts (Konfiguration) + schema.ts (Zod-Schema)
│   ├── consent/            Dienste-Registry, Katalog, aktive Dienste, Consent-Store
│   ├── components/
│   │   ├── *.svelte        Layout & UI: Button, Container, Section, PageTemplate,
│   │   │                   Header, Footer, GradientBlur
│   │   ├── consent/        Banner, Einstellungen, Footer-Link, Asset-Loader
│   │   ├── embeds/         YouTube, GoogleMap, OsmMap, IFrame, EmbedGate
│   │   ├── legal/          Impressum, Datenschutzerklärung, Adresse, Entwurfshinweis
│   │   ├── overlay/        Modal + Overlay-Manager
│   │   └── projects/       ProjectCard, ProjectGrid
│   ├── motion/             GSAP-Attachments
│   ├── projects/           Sortierung, Featured, Tags, Vor/Zurück
│   └── server/             contact.ts (Mail-Versand, nur serverseitig)
└── routes/
    ├── +layout.svelte      Skip-Link · Header · <main> · Footer · Consent
    ├── +page.svelte/.ts    Startseite aus content/sections
    ├── [slug]/             Markdown-Unterseiten aus content/pages
    ├── referenzen/         Übersicht + [slug]-Detailseiten
    ├── impressum/          Aus site.ts generiert
    ├── datenschutz/        Aus site.ts + aktiven Diensten generiert
    └── kontakt/            Formular + Form Action (einzige dynamische Route)
static/                     Dateien 1:1 ausgeliefert (robots.txt, Bilder unter /projects/…)
vite/                       Build-Plugins: Diensterkennung, iFrame-Umschreibung, rehype
content-collections.ts      Collections und Frontmatter-Schemas
vite.config.ts              Vite + SvelteKit-Konfiguration (ersetzt svelte.config.js)
PROMPT.md                   Historisch: ursprüngliche Projekt-Spezifikation (teilweise überholt)
```

---

## 6. Neue Kundenseite in 10 Schritten

1. **Repository kopieren** (Template-Kopie oder Fork) und `npm install`.
2. **`src/lib/config/site.ts` ausfüllen**: `name`, `logo`, `description`, `url`, `email`, `nav`, `footerLinks`, `headerCta`, `owner` (Impressumsangaben). → [Konfiguration](docs/konfiguration.md)
3. **Farben anpassen** im `@theme`-Block von `src/app.css` (`primary-*`, `brand`, `surface`, `ink`, …). → [Design-System](docs/design-system.md#9-rebranding-in-5-minuten)
4. **Schrift wählen**: `--font-sans` / `--font-display` setzen und die Schrift selbst hosten oder über einen registrierten Dienst laden.
5. **Favicon** in `src/lib/assets/favicon.svg` ersetzen.
6. **Inhalte schreiben**: `content/sections/*.md`, `content/projects/*.md`, ggf. `content/pages/*.md`. → [Inhalte](docs/inhalte.md)
7. **Dienste prüfen**: `services.always`, eigene Dienste unter `services.custom`, `fonts.adobe` nur wenn genutzt. → [Consent & Recht](docs/consent-und-recht.md)
8. **Rechtliches**: `legal.*` ergänzen, Texte prüfen lassen, dann `legal.draft: false`.
9. **Umgebungsvariablen** für Resend in Vercel setzen (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`).
10. **`npm run check && npm run lint && npm run build`**, dann bei Vercel importieren und Domain verbinden.

---

## 7. Dokumentation

| Dokument                                              | Inhalt                                                                                   |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [Architektur](docs/architektur.md)                    | Schichten, Build-Pipeline, Routen, Datenflüsse (Markdown, Consent, Kontakt, Header)      |
| [Komponenten](docs/komponenten.md)                    | Jede Komponente mit Props, Beispiel, Barrierefreiheit; APIs von Overlay, Consent, Motion |
| [Design-System](docs/design-system.md)                | Farben inkl. Kontrastwerten, Typografie, Layout, Form, Bewegung, Zustände, Rebranding    |
| [Inhalte pflegen](docs/inhalte.md)                    | Seiten, Sektionen, Referenzen, Frontmatter-Referenz, Bilder, Videos und Karten           |
| [Konfiguration](docs/konfiguration.md)                | Jedes Feld von `site.ts`, Umgebungsvariablen, Vite-Plugins, Deployment                   |
| [Consent & Recht](docs/consent-und-recht.md)          | Dienste-Registry, Erkennung, Banner, Speicherung, Events, generierte Rechtstexte         |
| [Entwicklung](docs/entwicklung.md)                    | Konventionen, How-tos, Qualitätssicherung, Fehlerbehebung                                |
| [Roadmap](docs/roadmap.md)                            | Historie, nächste Phasen, bekannte Probleme im Detail                                    |

---

## 8. Vor dem Livegang

- [ ] `site.ts`: echte Werte für `name`, `url`, `email`, `owner`, `description` (aktuell Platzhalter „Max Mustermann“, `example.com`)
- [ ] Impressum und Datenschutzerklärung unter `/impressum` und `/datenschutz` prüfen (lassen), dann `legal.draft: false`
- [ ] `legal.supervisoryAuthority` und `legal.lastUpdated` setzen
- [ ] Schrift klären – Satoshi wird derzeit nicht geladen (siehe [Bekannte Probleme](#9-bekannte-probleme))
- [ ] Domain bei Resend verifizieren (SPF/DKIM) und die drei Umgebungsvariablen in Vercel setzen
- [ ] Kontaktformular live testen – **ohne Umgebungsvariablen meldet es Erfolg, verschickt aber nichts**
- [ ] Cover-Bilder für Referenzen unter `static/projects/` ablegen und `cover`/`coverAlt` setzen
- [ ] Meta-Descriptions aller Seiten und Sektionen prüfen
- [ ] Bei Adobe Fonts: Live-Domain im Webprojekt freigeben und `font-display: swap` aktivieren – oder `fonts.adobe` entfernen
- [ ] Startseite auf dem Smartphone prüfen (Header-Breite, Menü, Banner)

---

## 9. Bekannte Probleme

Details und Lösungsvorschläge stehen in der [Roadmap](docs/roadmap.md#bekannte-probleme).

- **Satoshi wird nicht geladen.** Die Tokens setzen `'Satoshi'`, es gibt aber keine `@font-face`-Regel. Besucher ohne lokal installierte Schrift sehen `system-ui`. Selbst hosten ist laut Lizenz erlaubt, **die Dateien dürfen aber nicht in ein öffentliches Repository** (dieses ist öffentlich).
- **Adobe-Fonts-Kit ohne Verwendung.** `fonts.adobe` lädt nach Einwilligung das Kit `kdy6rrp`, dessen Familien kein Token mehr nutzt. Es ist der einzige einwilligungspflichtige Dienst – ohne ihn gäbe es in Produktion kein Banner.
- **Zwei Akzentfarben** (`primary` Blau, `brand` Orange) ohne klare Rollentrennung; `brand` als Textfarbe auf Weiß hat nur 2,9 : 1 Kontrast.
- **Kontaktformular ohne Env-Variablen** meldet Erfolg, obwohl nichts verschickt wird.
- **Fehlt noch:** eigene Fehlerseite (`+error.svelte`), `sitemap.xml`, Open-Graph-Tags außerhalb der Projektseiten, Tests, CI.

---

## 10. Credits

- Progressiver Blur nach [exord.de – Blur-Gradients mit CSS](https://exord.de/blog/blur-gradients-mit-css)
- Icons: [Lucide](https://lucide.dev)
- Schrift: [Satoshi](https://www.fontshare.com/fonts/satoshi) von Indian Type Foundry (ITF Free Font License)
- Die Rechtstext-Vorlagen ersetzen keine Rechtsberatung.
