# Design-System

Das visuelle Regelwerk der Seite: welche Tokens es gibt, wie sie eingesetzt werden und wie man die Marke für eine Kundenseite austauscht. Alle Werte stammen aus `src/app.css` (`@theme`) und den Komponenten.

- [1. Gestaltungsprinzipien](#1-gestaltungsprinzipien)
- [2. Farben](#2-farben)
- [3. Typografie](#3-typografie)
- [4. Layout & Abstände](#4-layout--abstände)
- [5. Form: Radien, Linien, Schatten](#5-form-radien-linien-schatten)
- [6. Bewegung](#6-bewegung)
- [7. Zustände & Interaktion](#7-zustände--interaktion)
- [8. Barrierefreiheit](#8-barrierefreiheit)
- [9. Rebranding in 5 Minuten](#9-rebranding-in-5-minuten)
- [10. Do & Don't](#10-do--dont)
- [11. Design-Schulden](#11-design-schulden)

---

## 1. Gestaltungsprinzipien

1. **Inhalt zuerst.** Ruhige weiße und hellgraue Flächen, großzügiger Weißraum, eine Inhaltsbreite von maximal 64 rem. Farbe ist die Ausnahme und lenkt den Blick.
2. **Mutige Typografie, wenig Ornament.** Große, fette Überschriften (`font-bold tracking-tight`), im Menü bis `text-7xl`. Keine Verläufe, keine Illustrationen, keine Deko-Schatten.
3. **Der Header ist Teil der Fläche.** Er liegt transparent über dem Inhalt, passt seine Logo-Farbe dem Untergrund an und bekommt erst beim Scrollen einen weichen, progressiven Blur statt einer harten Kante.
4. **Native Bausteine.** `<dialog>`, `<details>`, `<fieldset>` und Checkboxen statt nachgebauter Widgets. Die Gestaltung passt sich ihnen an, nicht umgekehrt.
5. **Bewegung mit Zweck.** Kurze Übergänge (200–300 ms) zeigen Zustandswechsel. Dekorative Animation ist optional und entfällt bei `prefers-reduced-motion` immer.
6. **Tokens statt Werte.** Im Code stehen nur semantische Klassen (`bg-surface-alt`, `text-ink-muted`), nie `blue-500` oder Hex-Werte. Eine Marke wird an genau einer Stelle getauscht.

---

## 2. Farben

### 2.1 Tokens

| Token                     | Wert                                 | Tailwind-Klassen                         | Rolle                                                     |
| ------------------------- | ------------------------------------ | ---------------------------------------- | --------------------------------------------------------- |
| `--color-surface`         | `#ffffff`                            | `bg-surface`, `text-surface`             | Standard-Hintergrund; Schrift auf dunklen Flächen         |
| `--color-surface-alt`     | `#f5f7fa`                            | `bg-surface-alt`                         | Abgesetzte Sektionen, Footer, Chips, Einstellungsgruppen  |
| `--color-ink`             | `#0f172a`                            | `text-ink`, `ring-ink/10`                | Fließtext und Überschriften, Linien mit Deckkraft         |
| `--color-ink-muted`       | `#475569`                            | `text-ink-muted`                         | Untertitel, Metadaten, Hinweise                           |
| `--color-primary-50`      | `#eef6ff`                            | `bg-primary-50`                          | Hinweisboxen, Hover von Secondary/Ghost, Bild-Platzhalter |
| `--color-primary-100`     | `#d9eaff`                            | `ring-primary-100`, `border-primary-100` | Dezente Rahmen, Untertitel auf Primärfläche               |
| `--color-primary-500`     | `#2f6fed`                            | `outline-primary-500`                    | **Fokusring**, Aufzählungszeichen in `prose`              |
| `--color-primary-600`     | `#1f57d1`                            | `bg-primary-600`, `text-primary-600`     | Primär-Button, Links in `prose`                           |
| `--color-primary-700`     | `#1b47a8`                            | `bg-primary-700`, `text-primary-700`     | Button-Hover, Sektion `tone="primary"`, Hinweistexte      |
| `--color-accent-500`      | `#f59e0b`                            | `border-accent-500`                      | Fehlerrahmen (`aria-invalid`), Bullets in `prose-invert`  |
| `--color-brand`           | `oklch(70.5% .213 47.6)` ≈ `#ff6900` | `bg-brand`, `hover:text-brand`           | Header-Buttons, Hover-Akzent in Menü und Referenzen       |
| `--color-brand-hover`     | `oklch(64.6% .222 41.1)` ≈ `#f54900` | `hover:bg-brand-hover`                   | Hover der Header-Buttons                                  |
| `--color-on-brand`        | `oklch(14.5% 0 0)` ≈ `#0a0a0a`       | `text-on-brand`                          | Schrift auf `brand`                                       |
| `--color-overlay`         | `oklch(14.5% 0 0)` ≈ `#0a0a0a`       | `bg-overlay`                             | Vollbild-Menü, Modal-Backdrop (55 %)                      |
| `--color-on-overlay`      | `#ffffff`                            | `text-on-overlay`                        | Schrift im Menü                                           |
| `--color-scrollbar-thumb` | `#94a3b8`                            | –                                        | Scrollbalken-Griff (global über `scrollbar-color`)        |
| `--color-scrollbar-track` | `#f5f7fa`                            | –                                        | Scrollbalken-Leiste                                       |

### 2.2 Zwei Farbwelten

Derzeit gibt es zwei Akzentsysteme nebeneinander:

| Welt                                | Wo                                                              | Charakter                         |
| ----------------------------------- | --------------------------------------------------------------- | --------------------------------- |
| **Primary (Blau)**                  | Buttons im Inhalt, Hero-Sektion, Links, Fokus, Consent-UI       | Seriös, zurückhaltend, „Template“ |
| **Brand (Orange auf Fast-Schwarz)** | Header-Buttons, Vollbild-Menü, Hover-Akzente in Menü/Referenzen | Laut, eigenständig, „vonjay.“     |

Die Brand-Welt ist die neuere und prägt den ersten Eindruck. Vorschlag zur Vereinheitlichung: [§11](#11-design-schulden).

### 2.3 Kontraste (WCAG 2.2)

Berechnet nach der WCAG-Luminanzformel. AA verlangt **4,5 : 1** für normalen Text, **3 : 1** für großen Text (ab 24 px bzw. 18,66 px fett) und für Bedienelemente/Grafik.

| Vordergrund → Hintergrund             | Kontrast  | Bewertung                     | Verwendet für                                                       |
| ------------------------------------- | --------- | ----------------------------- | ------------------------------------------------------------------- |
| `ink` → `surface`                     | **17,85** | AAA                           | Fließtext                                                           |
| `ink` → `surface-alt`                 | 16,63     | AAA                           | Text auf grauen Sektionen                                           |
| `ink-muted` → `surface`               | 7,58      | AAA                           | Untertitel, Metadaten                                               |
| `ink-muted` → `surface-alt`           | 7,06      | AAA                           | Footer, Chips                                                       |
| `surface` → `primary-600`             | 6,28      | AA                            | Primär-Button                                                       |
| `surface` → `primary-700`             | 8,36      | AAA                           | Hero-Text, Button-Hover                                             |
| `primary-100` → `primary-700`         | 6,83      | AA                            | Untertitel im Hero                                                  |
| `primary-700` → `primary-50`          | 7,66      | AAA                           | Hinweisboxen im Kontaktformular                                     |
| `on-brand` → `brand`                  | 6,86      | AA                            | Header-Buttons                                                      |
| `on-brand` → `brand-hover`            | 5,50      | AA                            | Header-Buttons (Hover)                                              |
| `brand` → `overlay`                   | 6,86      | AA                            | Aktiver Menüpunkt                                                   |
| `on-overlay` → `overlay`              | 19,80     | AAA                           | Menü-Links                                                          |
| `primary-500` → `surface`             | 4,55      | AA (knapp), ≥ 3 für Fokusring | Fokus-Outline                                                       |
| ⚠️ `brand` → `surface`                | **2,89**  | **nicht AA** für Text         | `hover:text-brand` auf Weiß (Karten, Zurück-Link, Vor/Zurück-Titel) |
| ⚠️ `accent-500` → `surface`           | **2,15**  | **unter 3 : 1**               | Fehlerrahmen `aria-invalid`                                         |
| `scrollbar-thumb` → `scrollbar-track` | 2,39      | dekorativ                     | Scrollbalken                                                        |

---

## 3. Typografie

### 3.1 Schriften

| Token                                                 | Familie               | Einsatz                                                                  |
| ----------------------------------------------------- | --------------------- | ------------------------------------------------------------------------ |
| `--font-sans`                                         | Satoshi               | Fließtext (`body`), UI                                                   |
| `--font-display`                                      | Satoshi               | `h1`–`h3` (global in `@layer base`), `prose-headings:font-display`, Menü |
| `--font-strelka`, `--font-fractul`, `--font-hairline` | Satoshi (Platzhalter) | Reserviert für Akzentschriften aus dem Adobe-Kit, derzeit ungenutzt      |

Fallback: `ui-sans-serif, system-ui, sans-serif`.

> ⚠️ **Satoshi wird aktuell nicht geladen** (keine `@font-face`-Regel). Wer die Schrift nicht lokal installiert hat, sieht die Systemschrift. Lösungswege: [Roadmap → Bekannte Probleme](roadmap.md#bekannte-probleme).

### 3.2 Skala

| Rolle             | Klassen                                         | Größe (mobil → ab `sm`) | Stellen                           |
| ----------------- | ----------------------------------------------- | ----------------------- | --------------------------------- |
| Menü-Links        | `font-display text-5xl sm:text-7xl font-bold`   | 48 → 72 px              | Vollbild-Menü                     |
| Seitentitel `h1`  | `text-4xl sm:text-5xl font-bold tracking-tight` | 36 → 48 px              | Hero, Referenzen, Projektseite    |
| Unterseiten-`h1`  | `text-4xl font-bold tracking-tight`             | 36 px                   | `PageTemplate`                    |
| Sektion `h2`      | `text-3xl font-bold tracking-tight`             | 30 px                   | Startseiten-Sektionen             |
| Logo              | `text-2xl font-bold`                            | 24 px                   | Header                            |
| Karten-Titel      | `text-xl font-bold tracking-tight`              | 20 px                   | `ProjectCard`                     |
| Modal-Titel       | `text-xl font-semibold`                         | 20 px                   | `Modal`                           |
| Lead / Untertitel | `text-lg text-ink-muted`                        | 18 px                   | Section-Subtitle, Intro-Texte     |
| Header-Buttons    | `text-lg font-medium uppercase`                 | 18 px                   | Header                            |
| Fließtext         | Standard / `prose`                              | 16 px                   | Inhalte                           |
| Klein             | `text-sm`                                       | 14 px                   | Metadaten, Footer, Banner, Fehler |
| Chips             | `text-xs font-medium`                           | 12 px                   | Leistungs-Tags                    |

Gewichte: **700** (Überschriften, Logo), **600** (Modal-Titel, Consent-Kategorien), **500** (Buttons, Labels, Chips), **400** (Text).

### 3.3 Markdown (`prose`)

`@tailwindcss/typography` liefert die Gestaltung der Markdown-Inhalte. Die Farben werden in `app.css` aus den Tokens abgeleitet:

- `.prose`: Text `ink`, Links `primary-600`, Bullets `primary-500`, Linien und Zitat-Rahmen `primary-100`
- `.prose-invert` (auf `tone="primary"`): Text `primary-50`, Überschriften/Links `surface`, Bullets `accent-500`

Die Breite ist auf `max-w-3xl` (≈ 65–75 Zeichen pro Zeile) begrenzt.

---

## 4. Layout & Abstände

| Element                | Wert                                                         | Hinweis                                                          |
| ---------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| Inhaltsbreite          | `max-w-5xl` (64 rem) + `px-4`                                | `Container`                                                      |
| Textbreite             | `max-w-3xl` (48 rem) bzw. `max-w-2xl` für Intros             | `prose`, Lead-Texte                                              |
| Sektions-Rhythmus      | `py-16 sm:py-24` (64 → 96 px)                                | Sektionen, Unterseiten, Referenzen                               |
| Header-Höhe            | `--spacing-header: 4.5rem` → `h-header`, `-mb-header`        | Ändern = Header und Offset passen sich gemeinsam an              |
| Header-Offset          | `main > :first-child { padding-top: var(--spacing-header) }` | Wurzel-Elemente in `<main>` setzen selbst **kein** `padding-top` |
| Anker-Offset           | `scroll-mt-20` (5 rem)                                       | Auf Sektionen                                                    |
| Abstand Titel → Inhalt | `mt-8`                                                       | Section, PageTemplate                                            |
| Abstand Inhalt → CTA   | `mt-8` (Button) / `mt-10` (Raster)                           | Startseite                                                       |
| Raster                 | `grid gap-6 sm:grid-cols-2 lg:grid-cols-3`                   | Referenzen                                                       |
| Breakpoints            | Tailwind-Standard (`sm` 40 rem, `lg` 64 rem)                 | Mobile-first                                                     |

Das Raster der Abstände folgt der 4-px-Skala von Tailwind. Verwendet werden vor allem 2, 3, 4, 6, 8, 10, 16 und 24.

---

## 5. Form: Radien, Linien, Schatten

| Element                        | Radius         | Linie                                                               | Schatten          |
| ------------------------------ | -------------- | ------------------------------------------------------------------- | ----------------- |
| Button (Inhalt), Eingabefelder | `rounded-lg`   | Secondary: `ring-1 ring-primary-100`; Felder: `border-ink-muted/40` | –                 |
| Header-Buttons                 | `rounded-md`   | –                                                                   | –                 |
| Karten (`ProjectCard`)         | `rounded-2xl`  | `ring-1 ring-ink/10`                                                | `hover:shadow-lg` |
| Modals, Consent-Banner         | `rounded-2xl`  | Banner: `ring-1 ring-primary-100`                                   | `shadow-2xl`      |
| Embed-Platzhalter              | `rounded-xl`   | `ring-1 ring-primary-100`                                           | –                 |
| Chips, Filter                  | `rounded-full` | Filter: `ring-1 ring-ink/10`                                        | –                 |
| Projekt-Cover                  | `rounded-2xl`  | –                                                                   | –                 |

**Regel:** Rahmen werden als `ring` gezeichnet, nicht als `border`. Das verändert das Layout nicht und lässt sich mit dem Fokusring kombinieren. Trennlinien zwischen Bereichen sind `border-t/border-y border-ink/10`.

### 5.1 Optischer Ausgleich bei Buttons mit Icon

**Regel:** Hat ein Button Text und Icon, ist der Innenabstand auf der **Icon-Seite 4 px kleiner** als auf der Text-Seite.

| Größe | Nur Text      | Icon hinten (`iconEnd`) | Icon vorn (`iconStart`) | Abstand Text ↔ Icon |
| ----- | ------------- | ----------------------- | ----------------------- | ------------------- |
| `sm`  | 12 px / 12 px | 12 px / **8 px**        | **8 px** / 12 px        | 8 px                |
| `md`  | 20 px / 20 px | 20 px / **16 px**       | **16 px** / 20 px       | 8 px                |
| `lg`  | 28 px / 28 px | 28 px / **22 px**       | **22 px** / 28 px       | 10 px               |

Der Abzug (`--btn-optical`) ist in `em` angegeben und skaliert mit `scale`. Bei `scale={1.5}` sind es auf `md` also 6 px.

**Warum:** Ein Icon füllt seinen Rahmen nicht aus, um die Glyphe herum bleibt Leerraum (bei Lucide 24er-Raster etwa 2 px je Seite, Pfeile noch mehr). Text dagegen reicht bis an seine Box. Bei gleichem Padding sieht die Icon-Seite deshalb breiter aus und der Button wirkt schief. Weniger Padding auf der Icon-Seite gleicht das aus, gemessen wird nach Optik, nicht nach Box.

**Umsetzung:** `Button` erledigt das automatisch, wenn das Icon über `iconStart`/`iconEnd` kommt. Icons nicht als Kind in die Beschriftung schreiben, sonst greift der Ausgleich nicht. Die Regel gilt auch für eigene Elemente mit Icon und Text (Header-Buttons, Chips, Links mit Pfeil).

**Prüfen:** Augen zusammenkneifen oder den Button unscharf ansehen. Beide Seiten sollen gleich viel Luft haben. Reine Icon-Buttons sind quadratisch und brauchen ein `aria-label`.

**Quellen:**

- [Practical UI](https://www.practical-ui.com/) (Adham Dannaway): Beispiel 16/16 px → 12/12 px mit 4 px Luft um Text und Icon. Im Ergebnis hat die Icon-Seite weniger Abstand.
- [Atlassian Design System – Evolving button and links (2025)](https://atlassian.design/whats-new/evolving-button-and-links): Neuer Button mit 12 px auf der Text-Seite und 8 px auf der Icon-Seite, 4 px Gap. Nur-Text-Buttons bleiben bei 12/12 px.
- [Material 3 / Jetpack Compose – `ButtonWithIconContentPadding`](https://kotlinlang.org/api/compose-multiplatform/material3/androidx.compose.material3/-button-defaults/-button-with-icon-content-padding.html): Eigenes, asymmetrisches Padding für Buttons mit Icon (Icon-Seite 16 dp statt 24 dp).
- [Jakub Krehel – Optical Alignment](https://jakub.kr/components/optical-alignment): Kleinere Polsterung auf der Icon-Seite, sonst wirkt der Inhalt verschoben.
- [Design Bridges – Optical effects](https://medium.com/design-bridges/optical-effects-9fca82b4cd9a): Unschärfe-Test zum Prüfen visueller Balance.

---

## 6. Bewegung

| Bewegung            | Dauer / Easing                                                        | Umsetzung                            |
| ------------------- | --------------------------------------------------------------------- | ------------------------------------ |
| Farbwechsel (Hover) | 150 ms (Tailwind `transition-colors`)                                 | Buttons, Links                       |
| Logo hell/dunkel    | 300 ms                                                                | Header, erst nach erstem Frame aktiv |
| Header-Blur ein/aus | 300 ms `ease`                                                         | `GradientBlur active`                |
| Modal ein/aus       | 200 ms Opazität, 250 ms Transform `ease`                              | `@starting-style`, `allow-discrete`  |
| Modal-Richtung      | `center` 1 rem hoch, `bottom` 100 % hoch, `left/right` 100 % seitlich | `--enter`                            |
| Karten-Bild-Zoom    | 500 ms, `scale-105`                                                   | `group-hover`                        |
| Karten-Schatten     | Tailwind-Standard                                                     | `transition-shadow`                  |
| Scroll-Reveal       | 0,8 s, `power2.out`, 32 px                                            | `reveal()` aus `#lib/motion`         |

**Regel:** Jede Bewegung hat ein `prefers-reduced-motion`-Gegenstück: `motion-reduce:transition-none`, `@media (prefers-reduced-motion: reduce)` in Komponenten-CSS oder `respectReducedMotion` in den GSAP-Helfern.

---

## 7. Zustände & Interaktion

| Zustand           | Darstellung                                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| Fokus             | Global `:focus-visible { outline: 2px primary-500; offset: 2px }`. Karten: `focus-within:ring-2 ring-primary-500` |
| Hover Button      | `primary-600 → primary-700`, Secondary/Ghost `→ primary-50`, Header `brand → brand-hover`                         |
| Hover Link/Karte  | Textfarbe `→ brand`, Karten-Schatten, Bild-Zoom                                                                   |
| Aktive Seite      | `aria-current="page"` → `text-brand` im Menü                                                                      |
| Filter aktiv      | `aria-pressed="true"` → `bg-ink text-surface`                                                                     |
| Ungültiges Feld   | `aria-invalid="true"` → `border-accent-500`, Fehlertext darunter                                                  |
| Erfolg            | `role="status"`, `bg-primary-50 text-primary-700`                                                                 |
| Fehler (Formular) | `role="alert"`, `bg-primary-50 text-primary-700`                                                                  |

Zustände werden **über ARIA-Attribute** gestylt (`aria-pressed:`, `aria-[current=page]:`, `aria-invalid:`). Visueller Zustand und Screenreader-Zustand können dadurch nicht auseinanderlaufen.

---

## 8. Barrierefreiheit

Verbindliche Regeln für neue Komponenten und Seiten:

1. **Ein `h1` pro Seite.** Komponenten mit Überschriften bieten `headingLevel` an.
2. **Skip-Link** „Zum Inhalt springen“ ist im Layout, `<main id="main" tabindex="-1">`.
3. **Landmarks:** `header`, `nav` (mit `aria-label`), `main`, `section aria-labelledby`, `footer`.
4. **Dialoge** nur als natives `<dialog>` mit `showModal()`.
5. **Formulare:** sichtbares `<label for>`, `autocomplete`, `aria-invalid` + `aria-describedby` auf den Fehlertext, Sammel-Hinweis mit `role="alert"`.
6. **Dynamische Ergebnisse** ansagen: Filter auf `/referenzen` haben eine `aria-live="polite"`-Region mit der Trefferzahl.
7. **Bilder:** `alt` aus dem Frontmatter (`coverAlt`), dekorative Bilder `alt=""`.
8. **Icons** dekorativ mit `aria-hidden`, Icon-Buttons mit `aria-label`.
9. **Kontrast:** Text ≥ 4,5 : 1, Bedienelemente ≥ 3 : 1 (siehe [§2.3](#23-kontraste-wcag-22)).
10. **Bewegung** respektiert `prefers-reduced-motion`.
11. **Sprache:** `<html lang="de">`, alle UI-Texte auf Deutsch.

---

## 9. Rebranding in 5 Minuten

Für eine Kundenseite:

1. **Farben:** Im `@theme`-Block von `src/app.css` die Werte von `primary-50 … 700`, `brand`, `brand-hover`, `on-brand`, `overlay` und `on-overlay` ersetzen. Tipp: Eine Tailwind-Palette (z. B. `emerald`) als Ausgangspunkt nehmen und die Stufen 50/100/500/600/700 übernehmen.
2. **Kontraste prüfen** – mindestens die Paare aus [§2.3](#23-kontraste-wcag-22).
3. **Schrift:** `--font-sans` und `--font-display` setzen. Die Schrift selbst hosten (`static/fonts/` + `@font-face` mit `font-display: swap`) oder über einen in der Registry eingetragenen Dienst laden (wie `fonts.adobe`).
4. **Logo:** `logo` in `site.ts` (Text). Ein Bild-Logo erfordert eine kleine Anpassung in `Header.svelte`.
5. **Favicon:** `src/lib/assets/favicon.svg` ersetzen.
6. **Header-Stil:** Wer den lauten Header nicht möchte, ändert `buttonClass` in `Header.svelte` und `bg-overlay` am Menü-Dialog.

---

## 10. Do & Don't

| ✅ Do                                                       | ❌ Don't                                                    |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| `text-ink-muted`, `bg-surface-alt`, `ring-ink/10`           | `text-gray-600`, `bg-[#f5f7fa]`, `border-slate-200`         |
| `Button` für alle Aktionen, `variant` statt eigener Klassen | Eigene Button-Stile pro Seite                               |
| Icons über `iconStart`/`iconEnd`                            | Icon als Kind im Button (gleiches Padding links und rechts) |
| Abstände aus der Skala (`py-16 sm:py-24`, `mt-8`)           | Beliebige Werte (`mt-[37px]`)                               |
| `ring` für Rahmen                                           | `border` auf interaktiven Elementen (verschiebt das Layout) |
| Zustände über ARIA stylen                                   | Zustände nur über eigene CSS-Klassen                        |
| Neue Farbe zuerst als Token anlegen                         | Einmalige Farbwerte direkt im Markup                        |
| Animation mit `reveal()` & Co.                              | `gsap.to` ohne Aufräumen und ohne reduced-motion-Prüfung    |

---

## 11. Design-Schulden

| #   | Problem                                                               | Vorschlag                                                                                                                                                                                               |
| --- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Zwei Akzentsysteme (`primary` Blau + `brand` Orange)                  | Eine Markenfarbe festlegen. Für „vonjay.“ z. B. `primary-*` auf eine Orange-Skala umstellen und `brand` als Alias darauf setzen.                                                                        |
| 2   | `hover:text-brand` auf Weiß hat nur 2,89 : 1                          | Auf hellem Grund ein eigenes Token mit dunklerer Stufe einführen (z. B. `--color-brand-text: #c2410c`, 5,18 : 1). `brand-hover` reicht mit 3,60 : 1 nicht. `brand` als Textfarbe nur auf dunklem Grund. |
| 3   | Fehlerzustand nutzt `accent-500` (2,15 : 1) und Primary-Text          | Eigene Tokens `--color-danger` (z. B. `#b91c1c`, 6,5 : 1) und `--color-danger-bg` einführen.                                                                                                            |
| 4   | Satoshi nicht geladen                                                 | Siehe [Roadmap](roadmap.md#bekannte-probleme)                                                                                                                                                           |
| 5   | Kein Dark Mode                                                        | Tokens sind vorbereitet: `@media (prefers-color-scheme: dark)` mit überschriebenen `--color-*`-Werten.                                                                                                  |
| 6   | Header-Buttons (`text-lg px-5`, Großbuchstaben) auf schmalen Displays | Geschätzte Mindestbreite ≈ 470 px. Den CTA unter `sm` ausblenden (`hidden sm:flex`) oder kleinere Buttons verwenden. Auf einem echten Gerät prüfen.                                                     |
| 7   | Hero ohne Bild/Bewegung                                               | `reveal()` für Titel/Untertitel, optional Porträt oder Arbeitsprobe mit `parallax()`.                                                                                                                   |
