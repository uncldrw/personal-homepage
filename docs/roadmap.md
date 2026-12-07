# Roadmap

Wo das Projekt steht, was als Nächstes kommt und welche Probleme bekannt sind.

- [Ziel](#ziel)
- [Historie](#historie)
- [Phase 1 – Livegang](#phase-1--livegang)
- [Phase 2 – Design-Konsolidierung](#phase-2--design-konsolidierung)
- [Phase 3 – SEO & Performance](#phase-3--seo--performance)
- [Phase 4 – Template-Produktisierung](#phase-4--template-produktisierung)
- [Phase 5 – Qualität & Automatisierung](#phase-5--qualität--automatisierung)
- [Bekannte Probleme](#bekannte-probleme)

---

## Ziel

1. **„vonjay.“ live bringen**: eine eigenständige, schnelle Portfolio-Seite, die selbst als Referenz für die eigene Arbeit dient.
2. **Ein Template, aus dem in unter einem Tag eine rechtssichere Kundenseite wird**: Konfiguration, Farben und Inhalte tauschen, fertig.

Messbare Ziele:

| Ziel                 | Zielwert                                                    |
| -------------------- | ----------------------------------------------------------- |
| Lighthouse (mobil)   | ≥ 95 in Performance, Accessibility, Best Practices, SEO     |
| Kontraste            | Alle Text-Kombinationen ≥ 4,5 : 1                           |
| JavaScript pro Seite | So wenig wie möglich; keine Fremd-Skripte ohne Einwilligung |
| Neue Kundenseite     | ≤ 1 Arbeitstag bis zur Vorschau                             |

---

## Historie

| Datum      | Meilenstein                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 03.12.2026 | Projektstart nach `PROMPT.md`: SvelteKit, Tailwind 4, Content Collections, Kontaktformular                                                  |
| 05.12.2026 | Content Collections ausgebaut; Consent-System mit Dienste-Registry und DSGVO-Texten                                                         |
| 07.12.2026 | Satoshi als Schrift; Referenzen mit Übersicht, Filter und Detailseiten                                                                      |
| 07.12.2026 | Consent-UI überarbeitet (gleichwertiges Ablehnen), neuer Header mit Vollbildmenü und GradientBlur, einheitliche Scrollbalken                |
| 07.12.2026 | Aufräumen (verwaiste Rechtstext-Markdowns, leere Komponente), konfigurierbares Logo/Header-CTA, eigenes Favicon, vollständige Dokumentation |

---

## Phase 1 – Livegang

- [ ] Schrift-Frage lösen (siehe [Bekannte Probleme #1](#1-satoshi-wird-nicht-geladen))
- [ ] Adobe-Kit entfernen oder wieder nutzen ([#2](#2-adobe-fonts-kit-ohne-verwendung))
- [ ] Echte Daten in `site.ts` (`name`, `url`, `email`, `owner`, `description`)
- [ ] Echte Texte in `content/sections/`, echte Referenzen mit Cover-Bildern
- [ ] Rechtstexte prüfen, `legal.supervisoryAuthority` und `legal.lastUpdated` setzen, `legal.draft: false`
- [ ] Resend: Domain verifizieren, Env-Variablen in Vercel, Formular live testen
- [ ] Header auf Smartphone-Breite prüfen ([#5](#5-header-auf-schmalen-displays))
- [ ] Domain verbinden, `site.url` anpassen

---

## Phase 2 – Design-Konsolidierung

| Aufgabe                        | Beschreibung                                                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Ein Akzentsystem               | `primary` und `brand` zusammenführen. Für „vonjay.“ die `primary`-Skala auf Orange umstellen, `brand` als Alias. |
| Barrierefreie Akzent-Textfarbe | Token `--color-brand-text` (≈ `#c2410c`, 5,18 : 1) für Hover/Links auf Weiß                                      |
| Fehlerfarbe                    | Tokens `--color-danger` / `--color-danger-bg`; Kontaktformular und Rahmen umstellen                              |
| Hero                           | Typografisch stärker (größere Skala ab `lg`), `reveal()` für Titel/Untertitel, optional Bild/Arbeitsprobe        |
| Referenz-Karten                | Echte Cover, `reveal({ targets: 'li' })` für das Raster                                                          |
| Fehlerseite                    | `src/routes/+error.svelte` im Stil der Seite (404 mit Link zur Startseite und zu den Referenzen)                 |
| Dark Mode                      | `prefers-color-scheme` über Token-Overrides in `app.css`; Header-Theme-Logik berücksichtigen                     |
| Accordion                      | In Arbeit (`src/lib/components/accordion/`); nach Fertigstellung in [Komponenten](komponenten.md) dokumentieren  |

---

## Phase 3 – SEO & Performance

| Aufgabe             | Beschreibung                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------- |
| `sitemap.xml`       | Prerenderte Route `src/routes/sitemap.xml/+server.ts` aus Sektionen, Seiten, Projekten        |
| `robots.txt`        | `Sitemap: https://…/sitemap.xml` ergänzen                                                     |
| Meta-Tags           | Open Graph + Twitter Card auf **allen** Seiten (heute nur Projektseiten), `og:image`-Fallback |
| Canonical           | `<link rel="canonical">` aus `site.url` + Pfad                                                |
| Strukturierte Daten | JSON-LD `Person` bzw. `Organization` auf der Startseite, `CreativeWork` für Projekte          |
| Bilder              | `@sveltejs/enhanced-img` (AVIF/WebP, `srcset`, Größen) für Cover                              |
| Schriften           | Self-Hosting + `preload` der Variable-Datei                                                   |
| `locale` nutzen     | `site.locale` für `<html lang>` und Datumsformate verwenden (heute ungenutzt)                 |

---

## Phase 4 – Template-Produktisierung

| Aufgabe                 | Beschreibung                                                               |
| ----------------------- | -------------------------------------------------------------------------- |
| Theme-Presets           | Mehrere `@theme`-Varianten (z. B. „ruhig“, „laut“), per Import umschaltbar |
| Bild-Logo               | Optionales `site.logo` als Bild (SVG) statt nur Text                       |
| Header-Varianten        | Klassische Navigation (Links sichtbar) als Alternative zum Vollbildmenü    |
| Setup-Skript            | `npm run new-site` fragt Name, Farben, Inhaber ab und schreibt `site.ts`   |
| Beispielinhalte trennen | Demo-Inhalte in `examples/`, damit Kundenrepos sauber starten              |
| Weitere Dienste         | Vimeo, Calendly, Plausible/Matomo als fertige Registry-Einträge            |
| Mehrsprachigkeit        | Optional, falls Kunden es brauchen (Paraglide o. ä.)                       |

---

## Phase 5 – Qualität & Automatisierung

| Aufgabe       | Beschreibung                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| Unit-Tests    | Vitest für `catalog.ts` (`matchEmbed`, `isExternal`), `schema.ts`, `projects/index.ts`, rehype-Plugin, Preprocessor |
| E2E-Tests     | Playwright: Kontaktformular (mit/ohne JS), Consent (Ablehnen → kein iFrame, Zustimmen → iFrame), Menü per Tastatur  |
| A11y-Tests    | `@axe-core/playwright` auf allen Routen                                                                             |
| CI            | GitHub Actions: `check`, `lint`, `build`, Tests bei jedem Push/PR                                                   |
| Lighthouse CI | Budget gemäß [Ziel](#ziel)                                                                                          |
| Lint sauber   | `GradientBlur.svelte` ist aktuell nicht Prettier-formatiert → `npm run format`                                      |

---

## Bekannte Probleme

### 1. Satoshi wird nicht geladen

**Problem:** `--font-sans` und `--font-display` verweisen auf `'Satoshi'`, aber es gibt keine `@font-face`-Regel und keinen Stylesheet-Link. Besucher ohne lokal installierte Satoshi sehen `system-ui`.

**Haken:** Die ITF Free Font License erlaubt Self-Hosting ausdrücklich, verbietet aber die Weitergabe der Schriftdateien über öffentliche Repositories oder Server (§ 02). **Dieses Repository ist öffentlich.**

**Optionen:**

| Option                                                                                                   | Datenschutz                               | Aufwand | Bemerkung                                            |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------- | ---------------------------------------------------- |
| A) Repository auf privat stellen, Schrift in `static/fonts/` committen                                   | ✅ keine Drittanfrage                     | gering  | Empfehlung, wenn das Repo nicht öffentlich sein muss |
| B) Schrift nur im Deployment bereitstellen (z. B. per Build-Schritt aus einer privaten Quelle)           | ✅                                        | mittel  | Repo bleibt öffentlich                               |
| C) Fontshare-CDN als Dienst in der Registry                                                              | ⚠️ IP an ITF (Indien), Einwilligung nötig | gering  | Bis zur Einwilligung Systemschrift                   |
| D) Ähnliche Schrift unter SIL Open Font License selbst hosten (z. B. Plus Jakarta Sans, Manrope, Outfit) | ✅                                        | gering  | Darf ins öffentliche Repo, Optik ändert sich leicht  |

Umsetzung für A/B: `Satoshi-Variable.woff2` und `Satoshi-VariableItalic.woff2` nach `static/fonts/`, in `src/app.css`:

```css
@font-face {
	font-family: 'Satoshi';
	src: url('/fonts/Satoshi-Variable.woff2') format('woff2');
	font-weight: 300 900;
	font-style: normal;
	font-display: swap;
}
@font-face {
	font-family: 'Satoshi';
	src: url('/fonts/Satoshi-VariableItalic.woff2') format('woff2');
	font-weight: 300 900;
	font-style: italic;
	font-display: swap;
}
```

Dazu in `src/app.html`: `<link rel="preload" href="/fonts/Satoshi-Variable.woff2" as="font" type="font/woff2" crossorigin />`.

### 2. Adobe-Fonts-Kit ohne Verwendung

`site.fonts.adobe` (Kit `kdy6rrp`) lädt nach Einwilligung ein Stylesheet von Adobe, aber kein Token nutzt mehr dessen Familien (früher `early-sans-variable`, `neulis-sans`). Der Dienst steht dadurch unnötig in Banner und Datenschutzerklärung. **Empfehlung:** `fonts.adobe` aus `site.ts` entfernen. Die Platzhalter-Tokens `--font-strelka`, `--font-fractul` und `--font-hairline` dann ebenfalls entfernen oder echten Schriften zuordnen.

### 3. Kontaktformular meldet Erfolg ohne Versand

Fehlen die Resend-Variablen, schreibt `sendContactMessage()` nur ins Server-Log und das Formular zeigt „Danke“. **Vorschlag:** In Produktion (`!dev`) stattdessen einen Fehler werfen, damit die Besucher den Hinweis mit der E-Mail-Adresse sehen.

### 4. Kontraste von Akzent- und Fehlerfarbe

`hover:text-brand` auf Weiß (2,89 : 1) und der Fehlerrahmen `accent-500` (2,15 : 1) unterschreiten WCAG AA. Lösung siehe [Phase 2](#phase-2--design-konsolidierung) und [Design-System §11](design-system.md#11-design-schulden).

### 5. Header auf schmalen Displays

Logo + „Mehr erfahren“ + „Menü“ in `text-lg` mit `px-5` und Großbuchstaben ergeben geschätzt ≈ 470 px Mindestbreite. Auf einem 375-px-Smartphone ist ein Überlauf wahrscheinlich. **Vorschlag:** CTA unter `sm` ausblenden (`hidden sm:flex`) oder auf mobilen Geräten kleinere Buttons verwenden. Mit echtem Gerät oder DevTools prüfen.

### 6. Kleinere Punkte

- Keine eigene Fehlerseite (`+error.svelte`). Es greift die Standardseite von SvelteKit.
- `og:`-Tags nur auf Projektseiten. `site.url` ist noch `https://example.com`, damit zeigen auch `og:image`-URLs ins Leere.
- `site.locale` ist definiert, wird aber nirgends verwendet.
- `PROMPT.md` beschreibt den Ursprungszustand und widerspricht in Teilen dem heutigen Stand (adapter-auto, „keine Icon-Bibliotheken“, „kein Cookie-Banner“, Adobe-Fonts-Einbindung in `app.html`). Er ist ein historisches Dokument, keine Vorgabe.
- `npm run lint` schlägt wegen der Formatierung von `GradientBlur.svelte` fehl.
