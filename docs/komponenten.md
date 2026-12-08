# Komponenten

Alle Komponenten liegen in `src/lib/components/` und werden über `#lib/components/...` importiert. Jeder Eintrag ist gleich aufgebaut: **Zweck · Props · Beispiel · Barrierefreiheit · Abhängigkeiten**. Die Props entsprechen 1:1 den `Props`-Typen im Code.

- **Layout:** [Container](#container) · [Section](#section) · [PageTemplate](#pagetemplate) · [Header](#header) · [Footer](#footer) · [GradientBlur](#gradientblur)
- **UI:** [Button](#button) · [Modal + overlay](#modal) · [Accordion](#accordion) · [Tabs](#tabs)
- **Referenzen:** [ProjectCard](#projectcard) · [ProjectGrid](#projectgrid) · [`#lib/projects`](#libprojects)
- **Preise & FAQ:** [PriceCard](#pricecard) · [PricingTable](#pricingtable) · [`#lib/pricing`](#libpricing) · [Faq](#faq) · [`#lib/faq`](#libfaq)
- **Consent:** [ConsentBanner](#consentbanner) · [ConsentSettings](#consentsettings) · [ConsentSettingsLink](#consentsettingslink) · [ServiceAssets](#serviceassets) · [`consent`-Store](#consent-store)
- **Embeds:** [EmbedGate](#embedgate) · [YouTube](#youtube) · [GoogleMap](#googlemap) · [OsmMap](#osmmap) · [IFrame](#iframe) · [consentEmbeds()](#consentembeds)
- **Recht:** [Address, DraftNotice, Imprint, PrivacyPolicy](#recht)
- **Sonstiges:** [Motion-Helfer](#motion-helfer-libmotion) · [Icons](#icons)

---

## Layout

### Container

Begrenzt die Inhaltsbreite (`max-w-5xl`, 64 rem) und setzt seitlichen Abstand (`px-4`).

| Prop       | Typ       | Default | Beschreibung |
| ---------- | --------- | ------- | ------------ |
| `children` | `Snippet` | –       | Inhalt       |

```svelte
<Container>Inhalt</Container>
```

---

### Section

Eine Sektion der Startseite mit optionaler Überschrift, Unterzeile und Hintergrundton.

| Prop           | Typ                               | Default     | Beschreibung                                                                 |
| -------------- | --------------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `id`           | `string`                          | –           | Anker (`/#about`). Daraus entsteht auch die ID der Überschrift `<id>-title`. |
| `title`        | `string`                          | –           | Überschrift                                                                  |
| `subtitle`     | `string`                          | –           | Unterzeile (`text-lg`, gedämpft)                                             |
| `tone`         | `'default' \| 'alt' \| 'primary'` | `'default'` | Weiß · Hellgrau · `primary-700` mit weißer Schrift                           |
| `headingLevel` | `1 \| 2`                          | `2`         | Die erste Sektion der Startseite trägt das einzige `h1`.                     |
| `children`     | `Snippet`                         | –           | Inhalt                                                                       |

```svelte
<Section id="about" title="Über mich" subtitle="Ein paar Worte." tone="alt">
	<p>…</p>
</Section>
```

- **Barrierefreiheit:** `<section aria-labelledby="<id>-title">`. `scroll-mt-20` verhindert, dass Anker-Sprünge unter dem Header landen.
- **Besonderheit:** `tone="primary"` setzt `data-header-theme="dark"`, damit das Header-Logo hell wird. Das vertikale Padding sitzt bewusst in einem inneren `div`, damit `padding-top` der Sektion für den Header-Offset frei bleibt.

---

### PageTemplate

Vorlage für Unterseiten: setzt `<title>` (`Titel · Seitenname`) und Meta-Description, rendert das `h1` und den Inhalt in `prose`.

| Prop          | Typ       | Default            | Beschreibung     |
| ------------- | --------- | ------------------ | ---------------- |
| `title`       | `string`  | –                  | `h1` + `<title>` |
| `description` | `string`  | `site.description` | Meta-Description |
| `children`    | `Snippet` | –                  | Inhalt           |

```svelte
<PageTemplate title="Kontakt" description="So erreichst du mich.">
	<p>…</p>
</PageTemplate>
```

Im Inhalt gelten die `prose`-Stile. Elemente, die nicht wie Fließtext aussehen sollen (Formulare, Hinweisboxen), bekommen `class="not-prose"`.

---

### Header

Überlagernder Header mit Text-Logo, optionalem Call-to-Action und Menü-Button, der ein Vollbild-Menü öffnet. Keine Props, alles kommt aus `site.ts`.

| Quelle in `site.ts`   | Wirkung                                                 |
| --------------------- | ------------------------------------------------------- |
| `logo` (sonst `name`) | Text-Logo, verlinkt auf `/`                             |
| `headerCta`           | Hervorgehobener Link neben „Menü“, entfällt ohne Angabe |
| `nav`                 | Links im Vollbild-Menü                                  |

**Verhalten**

- Liegt mit `sticky top-0 -mb-header` über dem Inhalt. Beim Scrollen blendet ein [GradientBlur](#gradientblur) ein.
- Liegt eine Fläche mit `data-header-theme="dark"` unter dem Header, wird das Logo hell (siehe [Architektur §6](architektur.md#6-header-blur-und-helldunkel-erkennung)).
- Das Menü ist ein `<dialog id="site-menu">` (`showModal()`). Es schließt bei Klick auf einen Link, mit Escape, über „Schließen“ und nach jeder Navigation (`afterNavigate`).
- Aktiver Link: `aria-current="page"`, wenn der Pfad passt oder darunter liegt (`/referenzen/…`). Anker-Links (`/#about`) gelten nie als aktiv.

**Barrierefreiheit:** Menü-Button mit `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`. Dialog mit `aria-label="Hauptmenü"`, Navigation mit `aria-label="Hauptnavigation"`. Fokusfalle und Fokus-Rückgabe übernimmt der Browser.

**Abhängigkeiten:** `site`, `GradientBlur`, `@lucide/svelte` (`Menu`, `X`, `ArrowUpRight`).

---

### Footer

Copyright mit aktuellem Jahr, `site.footerLinks` und der Link „Cookie-Einstellungen“. Keine Props.

```svelte
<Footer />
```

**Barrierefreiheit:** `<nav aria-label="Rechtliches">` mit Liste.

---

### GradientBlur

Progressiver Blur: mehrere Ebenen mit steigendem `backdrop-filter` und versetzten Masken. Die Unschärfe baut sich von einer Kante zur anderen stufenlos ab. Füllt den nächsten positionierten Eltern-Container (`absolute inset-0`).

| Prop     | Typ                                      | Default  | Beschreibung                                                 |
| -------- | ---------------------------------------- | -------- | ------------------------------------------------------------ |
| `side`   | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'`  | Kante mit dem stärksten Blur                                 |
| `layers` | `number`                                 | `6`      | Anzahl Ebenen: mehr wirkt weicher, kostet aber mehr Leistung |
| `blur`   | `number`                                 | `3`      | Maximaler Blur in px                                         |
| `fade`   | `string`                                 | `'100%'` | Länge der Übergangszone als CSS-Länge                        |
| `tint`   | `string \| false`                        | `false`  | Leichte Abdunklung zur Blur-Kante (CSS-Farbe)                |
| `active` | `boolean`                                | `true`   | Ein-/Ausblenden mit 300-ms-Transition                        |
| `class`  | `string`                                 | `''`     | Zusätzliche Klassen                                          |

```svelte
<div class="pointer-events-none absolute inset-x-0 top-0 h-28">
	<GradientBlur side="top" layers={6} blur={4} fade="60%" active={scrolled} />
</div>
```

**Barrierefreiheit:** `aria-hidden="true"`, `pointer-events: none`. Ohne Transition bei `prefers-reduced-motion`.

---

## UI

### Button

Rendert `<a>`, wenn `href` gesetzt ist, sonst `<button>`. Alle weiteren Attribute werden durchgereicht.

| Prop        | Typ                                   | Default     | Beschreibung                                           |
| ----------- | ------------------------------------- | ----------- | ------------------------------------------------------ |
| `href`      | `string`                              | –           | Macht den Button zum Link                              |
| `variant`   | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | Gefüllt · weiß mit Ring · nur Text                     |
| `size`      | `'sm' \| 'md' \| 'lg'`                | `'md'`      | Schrift 14 · 16 · 18 px, Abstände passend              |
| `scale`     | `number`                              | `1`         | Stufenloser Faktor, alles skaliert mit (z. B. `1.25`)  |
| `iconStart` | Svelte-Komponente (z. B. Lucide)      | –           | Icon vor der Beschriftung, Icon-Seite weniger Padding  |
| `iconEnd`   | Svelte-Komponente (z. B. Lucide)      | –           | Icon nach der Beschriftung, Icon-Seite weniger Padding |
| `type`      | `'button' \| 'submit' \| 'reset'`     | `'button'`  | Nur für `<button>`                                     |
| `class`     | `ClassValue`                          | `''`        | Zusätzliche Klassen (auch Arrays/Objekte)              |
| `children`  | `Snippet`                             | –           | Beschriftung (Icons über `iconStart`/`iconEnd`)        |
| `...rest`   | Anchor- & Button-Attribute            | –           | `onclick`, `target`, `rel`, `aria-*`, `style`, …       |

```svelte
<Button href="/kontakt" iconEnd={ArrowRight}>Kontakt</Button>
<Button variant="secondary" iconStart={ArrowLeft}>Zurück</Button>
<Button size="lg" scale={1.2}>Hero-CTA</Button>
<Button class="w-full">Volle Breite</Button>
<Button class="[--btn-px:2em]">Breiteres Padding</Button>
```

**Skalierung**

Alle Maße kommen aus CSS-Variablen im `<style>`-Block und sind in `em` angegeben. Sie hängen also an der Schriftgröße. Die Schriftgröße ist `--btn-font × --btn-scale`. Ändert sich eine der beiden, wachsen Padding, Abstand, Icon, Radius und optischer Ausgleich mit. Weil `--btn-font` in `rem` angegeben ist, folgt der Button auch der fluiden Grundschrift.

| Variable        | `sm`     | `md`  | `lg`     | Wirkung                            |
| --------------- | -------- | ----- | -------- | ---------------------------------- |
| `--btn-font`    | 0.875rem | 1rem  | 1.125rem | Schriftgröße (Basis für alle `em`) |
| `--btn-scale`   | 1        | 1     | 1        | Faktor, per Prop `scale`           |
| `--btn-px`      | 12 px    | 20 px | 28 px    | Innenabstand links/rechts          |
| `--btn-py`      | 8 px     | 10 px | 14 px    | Innenabstand oben/unten            |
| `--btn-gap`     | 8 px     | 8 px  | 10 px    | Abstand Text ↔ Icon                |
| `--btn-icon`    | 18 px    | 16 px | 20 px    | Icon-Größe                         |
| `--btn-radius`  | 8 px     | 8 px  | 10 px    | Eckenradius                        |
| `--btn-optical` | 4 px     | 4 px  | 6 px     | Abzug auf der Icon-Seite (§ 5.1)   |

Die Komponente setzt die öffentlichen `--btn-*`-Variablen nie selbst, sie hat nur Fallbacks (intern `--_*`). Deshalb gewinnt eine Überschreibung von außen immer, auch gegen die Voreinstellung von `size`. Die px-Werte gelten bei `scale` 1 und 16 px Grundschrift. Im Code stehen sie als `calc(Xem / Y)`, also X px bei Y px Schrift.

- **Breite:** frei über Klassen (`w-full`, `w-64`, `min-w-40`). Der Inhalt bleibt mittig, der optische Ausgleich bleibt erhalten.
- **Einzelne Werte überschreiben:** per Tailwind-Arbitrary-Property (`class="[--btn-px:2em]"`) oder `style="--btn-radius: 999px"`. Padding-, Gap- und Radius-Utilities wie `px-8` oder `rounded-full` greifen nicht, weil die Werte aus den Variablen kommen.

- **Regel:** Auf dunklem Grund (`tone="primary"`) `variant="secondary"` verwenden. Die Startseite macht das automatisch.
- **Regel – Icons:** Icons immer über `iconStart`/`iconEnd` übergeben, nicht als Kind. Nur so verkleinert der Button den Innenabstand auf der Icon-Seite und wirkt optisch mittig. Das Icon bekommt automatisch `--btn-icon` als Größe und `aria-hidden`. Details: [Design-System § 5.1](design-system.md#51-optischer-ausgleich-bei-buttons-mit-icon).
- **Barrierefreiheit:** Externe Links mit `target="_blank"` immer mit `rel="noopener noreferrer"` versehen. Reine Icon-Buttons brauchen ein `aria-label`.

---

### Modal

Dialog, Bottom-Sheet oder Seitenleiste auf Basis von `<dialog>`. Import aus `#lib/components/overlay`.

| Prop          | Typ                                         | Default       | Beschreibung                                                   |
| ------------- | ------------------------------------------- | ------------- | -------------------------------------------------------------- |
| `open`        | `boolean` (bindable)                        | `false`       | Lokal gesteuert per `bind:open`                                |
| `id`          | `string`                                    | –             | Macht das Modal **benannt**, gesteuert über `overlay.open(id)` |
| `title`       | `string`                                    | –             | Überschrift (`h2`, verknüpft per `aria-labelledby`)            |
| `description` | `string`                                    | –             | Unterzeile (`aria-describedby`)                                |
| `size`        | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`    | `'md'`        | 24 / 40 / 56 / 72 rem oder Vollbild                            |
| `placement`   | `'center' \| 'bottom' \| 'left' \| 'right'` | `'center'`    | Mitte, Bottom-Sheet oder Seitenleiste (24 rem)                 |
| `dismissible` | `boolean`                                   | `true`        | `false` = Escape und Klick auf den Hintergrund schließen nicht |
| `closeButton` | `boolean`                                   | `true`        | X-Button oben rechts (nur wenn `dismissible`)                  |
| `closeLabel`  | `string`                                    | `'Schließen'` | `aria-label` des X-Buttons                                     |
| `class`       | `string`                                    | `''`          | Klassen am `<dialog>`                                          |
| `onopen`      | `() => void`                                | –             | Nach dem Öffnen                                                |
| `onclose`     | `() => void`                                | –             | Nach dem Schließen                                             |
| `header`      | `Snippet<[{ close }]>`                      | –             | Ersetzt die Standard-Überschrift                               |
| `children`    | `Snippet<[{ close }]>`                      | –             | Inhalt (scrollt bei Bedarf)                                    |
| `footer`      | `Snippet<[{ close }]>`                      | –             | Fußleiste mit Trennlinie, rechtsbündig                         |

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

<!-- Benannt und von überall steuerbar -->
<Modal id="filter" placement="right" title="Filter">…</Modal>
<button onclick={() => overlay.open('filter')}>Filter</button>
```

**Verhalten:** Ein- und Ausblenden per CSS (`@starting-style`, `transition-behavior: allow-discrete`). Die Richtung hängt von `placement` ab. Das Backdrop färbt sich mit `--color-overlay` auf 55 %. Ein Klick auf den Hintergrund schließt nur, wenn Drücken **und** Loslassen auf dem Hintergrund passieren. So schließt ein versehentliches Herausziehen beim Markieren von Text das Modal nicht.

**Barrierefreiheit:** Fokusfalle, Escape, `inert`-Hintergrund und Fokus-Rückgabe kommen vom Browser. Ohne Animation bei `prefers-reduced-motion`.

#### `overlay`-Manager

`src/lib/components/overlay/overlay.svelte.ts`, ein Singleton mit Runes.

| Member         | Beschreibung                                     |
| -------------- | ------------------------------------------------ |
| `open(id)`     | Benanntes Modal öffnen                           |
| `close(id?)`   | Schließen; ohne `id` das oberste                 |
| `toggle(id)`   | Umschalten                                       |
| `closeAll()`   | Alle benannten schließen                         |
| `isOpen(id)`   | Reaktiver Status                                 |
| `stack`, `top` | Liste/oberstes offenes Overlay (auch unbenannte) |

Solange `stack` nicht leer ist, ist `<html>` mit `overflow: hidden` gesperrt. Die Scrollbalken-Breite wird als `padding-right` ausgeglichen, damit nichts springt.

---

### Accordion

Auf- und zuklappbare Einträge. Der Inhalt ist ein beliebiges Snippet, also Text, Bilder oder ganze Komponenten. Import aus `#lib/components/accordion/index.ts`.

**`Accordion`** (Gruppe, optional):

| Prop       | Typ             | Default | Beschreibung                                                         |
| ---------- | --------------- | ------- | -------------------------------------------------------------------- |
| `multiple` | `boolean`       | `false` | `false` = nur ein Eintrag offen; öffnet einer, schließen die anderen |
| `class`    | `string`        | `''`    | Klassen am Wrapper (Standard: Trennlinien zwischen Einträgen)        |
| `children` | `Snippet`       | –       | Die `AccordionItem`s                                                 |
| `...rest`  | `div`-Attribute | –       |                                                                      |

**`AccordionItem`** (funktioniert auch ohne `Accordion`):

| Prop           | Typ                     | Default | Beschreibung                                       |
| -------------- | ----------------------- | ------- | -------------------------------------------------- |
| `title`        | `string`                | –       | Text der Kopfzeile                                 |
| `header`       | `Snippet<[{ open }]>`   | –       | Frei gestaltbare Kopfzeile statt `title`           |
| `open`         | `boolean` (bindable)    | `false` | Offen-Zustand, per `bind:open` von außen steuerbar |
| `disabled`     | `boolean`               | `false` | Kopf nicht bedienbar                               |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3`     | Überschriftenebene um den Kopf-Button              |
| `class`        | `string`                | `''`    | Klassen am Eintrag                                 |
| `contentClass` | `string`                | `''`    | Klassen am Inhaltsbereich (Standard `pb-6`)        |
| `children`     | `Snippet`               | –       | Inhalt                                             |

```svelte
<script lang="ts">
	import { Accordion, AccordionItem } from '#lib/components/accordion/index.ts';
	import { Star } from '@lucide/svelte';
</script>

<Accordion>
	<AccordionItem title="Was kostet ein Projekt?" open>Ein einfacher Text.</AccordionItem>
	<AccordionItem title="Referenzen">
		<ProjectGrid {projects} />
	</AccordionItem>
	<AccordionItem>
		{#snippet header({ open })}
			<span class="flex items-center gap-3">
				<Star class="size-5" aria-hidden="true" /> Highlights
			</span>
		{/snippet}
		<MeineKomponente />
	</AccordionItem>
</Accordion>
```

**Verhalten:** Die Höhe animiert über `grid-template-rows` (`0fr` ↔ `1fr`). Das funktioniert mit Inhalt beliebiger Höhe. Zugeklappter Inhalt bleibt im DOM und ist nur `inert`, Komponenten darin behalten also ihren Zustand. Starten im Einzelmodus mehrere Einträge mit `open`, bleibt nur der erste offen. Das wird schon beim Rendern entschieden, Server und Browser zeigen also dasselbe.

**Barrierefreiheit:** Der Kopf ist ein `<button>` mit `aria-expanded`/`aria-controls` in einer Überschrift (`headingLevel`). Der Inhalt ist eine `region` mit `aria-labelledby`. Bei `prefers-reduced-motion` gibt es keine Animation.

---

### Tabs

Reiter mit beliebig vielen Einträgen. Beschriftung und Inhalt können beliebiges Markup oder ganze Komponenten sein. Aufgebaut aus vier Bausteinen, Import aus `#lib/components/tabs/index.ts`. Wird auch im [ConsentBanner](#consentbanner) verwendet.

| Baustein   | Props                                                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| `Tabs`     | `value` (bindable; ohne Wert ist der erste Tab aktiv), `variant`: `'underline'` (Standard) · `'pill'`, `div`-Attribute |
| `TabList`  | `div`-Attribute. Braucht `aria-label` oder `aria-labelledby`                                                           |
| `Tab`      | `value` (Pflicht; nur Buchstaben, Ziffern, `-`, `_`), `disabled`, `button`-Attribute, Beschriftung als `children`      |
| `TabPanel` | `value` (Pflicht), `keepMounted` (Standard `false`), `div`-Attribute, Inhalt als `children`                            |

- **`underline`:** Reiter mit Unterstrich, z. B. für Bereiche in Dialogen.
- **`pill`:** Segment-Schalter, z. B. für Monatlich/Jährlich bei Preisen (fertig verbaut in [PricingTable](#pricingtable)).

```svelte
<script lang="ts">
	import { Tabs, TabList, Tab, TabPanel } from '#lib/components/tabs/index.ts';
	let billing = $state<'monthly' | 'yearly'>('monthly');
</script>

<Tabs variant="pill" bind:value={billing}>
	<TabList aria-label="Abrechnungszeitraum">
		<Tab value="monthly">Monatlich</Tab>
		<Tab value="yearly">Jährlich</Tab>
	</TabList>
	<TabPanel value="monthly" class="mt-6">
		<PriceCard name="Basis" price={29} interval="month" />
	</TabPanel>
	<TabPanel value="yearly" class="mt-6">
		<PriceCard name="Basis" price={290} interval="year" />
	</TabPanel>
</Tabs>
```

**Verhalten:** Standardmäßig wird nur das aktive Panel gerendert. Beim Wechsel wird es also neu gemountet und startet mit frischem Zustand. Mit `keepMounted` bleiben die Panels im DOM (nur `hidden`) und behalten ihren Zustand. `bind:this` auf `Tabs` liefert eine `focus()`-Methode, die den aktiven Reiter fokussiert.

**Barrierefreiheit:** WAI-ARIA-Tabs mit automatischer Aktivierung. Die Pfeiltasten ←/→ wechseln den Reiter, Pos1/Ende springen zum ersten bzw. letzten. Nur der aktive Reiter liegt in der Tab-Reihenfolge (Roving `tabindex`). Panels sind per `tabindex="0"` erreichbar, auch wenn sie nur Text enthalten. Zustände werden über `aria-selected:` gestylt.

---

## Referenzen

### ProjectCard

Karte mit Cover (oder Initialen-Platzhalter), Kunde · Jahr, Titel, Kurzbeschreibung und Leistungs-Chips. Die ganze Karte ist klickbar.

| Prop           | Typ       | Default | Beschreibung                     |
| -------------- | --------- | ------- | -------------------------------- |
| `project`      | `Project` | –       | Eintrag aus `#lib/projects`      |
| `headingLevel` | `2 \| 3`  | `3`     | `2` auf `/referenzen`, sonst `3` |

**Barrierefreiheit:** Nur der Titel ist ein echter Link. Ein `::after`-Pseudo-Element dehnt die Klickfläche auf die Karte aus (keine verschachtelten Links, Screenreader hören den Titel einmal). Der Fokus wird als Ring um die ganze Karte gezeigt (`focus-within`). Cover-Bilder laden `lazy`, der Zoom-Effekt entfällt bei `motion-reduce`.

### ProjectGrid

Responsives Raster aus `ProjectCard`s (1 / 2 / 3 Spalten ab `sm` / `lg`) als `<ul>`.

| Prop           | Typ           | Default | Beschreibung               |
| -------------- | ------------- | ------- | -------------------------- |
| `projects`     | `Project[]`   | –       | Anzuzeigende Projekte      |
| `headingLevel` | `2 \| 3 \| 4` | `3`     | Wird an die Karten gegeben |

```svelte
<ProjectGrid projects={featuredProjects(3)} />
```

### `#lib/projects`

`src/lib/projects/index.ts`

| Export                 | Beschreibung                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| `Project`              | Typ eines Projekts (aus Content Collections abgeleitet)                                          |
| `projects`             | Alle Projekte ohne `draft`, sortiert nach `order` ↑, dann `year` ↓, dann Titel (deutsch)         |
| `featuredProjects(n?)` | `featured: true`-Projekte; gibt es keine, die ersten nach Sortierung. Optional auf `n` begrenzt. |
| `findProject(slug)`    | `{ project, previous, next }` oder `undefined`                                                   |
| `projectTags(list?)`   | Alle Tags, dedupliziert und alphabetisch                                                         |
| `projectHref(project)` | `/referenzen/<slug>`                                                                             |

---

## Preise & FAQ

### PriceCard

Karte für ein Preispaket, reine Darstellung. Import aus `#lib/components/pricing/index.ts`.

| Prop           | Typ                 | Default | Beschreibung                                    |
| -------------- | ------------------- | ------- | ----------------------------------------------- |
| `name`         | `string`            | –       | Paketname (Überschrift)                         |
| `description`  | `string`            | –       | Kurzbeschreibung                                |
| `price`        | `number`            | –       | Preis in Euro für den Zeitraum                  |
| `interval`     | `'month' \| 'year'` | –       | Einheit hinter dem Preis („/ Monat“, „/ Jahr“)  |
| `note`         | `string`            | –       | Zeile unter dem Preis                           |
| `features`     | `string[]`          | `[]`    | Liste mit Häkchen                               |
| `highlighted`  | `boolean`           | `false` | Ring in Primärfarbe, Schatten, gefüllter Button |
| `badge`        | `string`            | –       | Label über der Karte                            |
| `cta`          | `{ label, href }`   | –       | Button am Kartenende (volle Breite)             |
| `headingLevel` | `2 \| 3 \| 4`       | `3`     | Ebene der Paket-Überschrift                     |
| `class`        | `string`            | `''`    | Zusätzliche Klassen                             |
| `children`     | `Snippet`           | –       | Zusätzlicher Inhalt unter der Feature-Liste     |

```svelte
<PriceCard
	name="Plus"
	price={59}
	interval="month"
	features={['2 Stunden Änderungen pro Monat']}
	highlighted
	badge="Beliebt"
	cta={{ label: 'Anfragen', href: '/kontakt' }}
/>
```

### PricingTable

Alle Pakete mit einem Umschalter Monatlich/Jährlich ([Tabs](#tabs) im Stil `pill`). Der Umschalter gilt für alle Karten gleichzeitig. Die Karten verteilen sich automatisch auf so viele Spalten, wie Platz ist (mind. 16 rem breit).

| Prop           | Typ                     | Default     | Beschreibung                             |
| -------------- | ----------------------- | ----------- | ---------------------------------------- |
| `plans`        | `Plan[]`                | –           | Pakete, meist `plans` aus `#lib/pricing` |
| `billing`      | `'monthly' \| 'yearly'` | `'monthly'` | Aktiver Zeitraum (bindable)              |
| `headingLevel` | `2 \| 3 \| 4`           | `3`         | Ebene der Paket-Überschriften            |

```svelte
<PricingTable plans={data.plans} />
```

Bei „Jährlich“ steht unter jedem Preis der Monatsanteil, am Reiter die größte Ersparnis („bis −17 %“). Inhalte: [Preispakete](inhalte.md#5-preispakete-contentplans).

### `#lib/pricing`

| Export                   | Beschreibung                                                      |
| ------------------------ | ----------------------------------------------------------------- |
| `Plan`                   | Typ eines Pakets (aus Content Collections)                        |
| `BillingInterval`        | `'monthly' \| 'yearly'`                                           |
| `plans`                  | Alle Pakete, sortiert nach `order`, dann Monatspreis              |
| `formatPrice(n)`         | `29` → „29 €“, `24.1666` → „24,17 €“                              |
| `yearlySaving(plan)`     | Ersparnis der Jahreszahlung gegenüber 12 × Monatspreis in Prozent |
| `maxYearlySaving(list?)` | Größte Ersparnis aller Pakete                                     |

### Faq

Häufige Fragen als [Accordion](#accordion). Einträge mit `block: projects` zeigen unter der Antwort Referenz-Karten, also eine ganze Komponente im Akkordeon. Import aus `#lib/components/Faq.svelte`.

| Prop           | Typ           | Default | Beschreibung                                                 |
| -------------- | ------------- | ------- | ------------------------------------------------------------ |
| `faqs`         | `Faq[]`       | –       | Einträge, meist `faqs()` aus `#lib/faq`                      |
| `multiple`     | `boolean`     | `false` | Mehrere Antworten gleichzeitig offen                         |
| `headingLevel` | `2 \| 3 \| 4` | `3`     | Ebene der Fragen; Referenz-Karten liegen eine Ebene darunter |
| `class`        | `string`      | `''`    | Klassen am Akkordeon                                         |

```svelte
<Faq faqs={data.faqs} class="max-w-3xl" />
```

### `#lib/faq`

| Export     | Beschreibung                                                                        |
| ---------- | ----------------------------------------------------------------------------------- |
| `Faq`      | Typ eines Eintrags inkl. aufgelöster `projects`                                     |
| `faqs(n?)` | Alle Einträge sortiert nach `order`, `block: projects` aufgelöst, optional begrenzt |

---

## Consent

Konzept und Konfiguration: [Consent & Recht](consent-und-recht.md).

### ConsentBanner

Wird einmal im Layout eingebunden. Keine Props. Zeigt je nach `site.consent.banner` eine schwebende Karte unten rechts (`'bar'`) oder ein blockierendes `Modal` (`'modal'`).

- Inhalt: kurzer Text, Link zur Datenschutzerklärung, **zwei gleich große Buttons** „Alles akzeptieren“ / „Ablehnen“. Ablehnen ist genauso direkt erreichbar wie Zustimmen.
- `const showTabs = false` im Skript blendet die Tabs „Übersicht / Einstellungen“ aus. Mit `true` erscheinen sie wieder, gebaut mit der [Tabs](#tabs)-Komponente und mit [ConsentSettings](#consentsettings) im zweiten Tab.
- Escape schließt die Leiste, sobald schon eine Entscheidung existiert.
- Wird über den Footer-Link geöffnet, springt der Fokus in das Banner.

### ConsentSettings

Einstellungen nach Kategorie (Schalter mit Zwischenzustand) und pro Dienst (aufklappbar mit Zweck, Anbieter und Link zur Datenschutzerklärung). Buttons: Ablehnen · Alle akzeptieren · Auswahl speichern. Keine Props. Startet mit der gespeicherten Auswahl.

### ConsentSettingsLink

Button „Cookie-Einstellungen“, der das Banner öffnet. Wird im Footer und in der Datenschutzerklärung verwendet.

| Prop    | Typ      | Default | Beschreibung |
| ------- | -------- | ------- | ------------ |
| `class` | `string` | `''`    | Klassen      |

### ServiceAssets

Wird einmal im Layout eingebunden. Schreibt `preconnect`, Stylesheets und Skripte aktiver Dienste in `<head>`: sofort, wenn der Dienst keine Einwilligung braucht, sonst erst nach Zustimmung. Darüber hängt zum Beispiel Adobe Fonts am Consent.

### `consent`-Store

`src/lib/consent/consent.svelte.ts`, ein Singleton.

| Member                                                  | Beschreibung                                                                         |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `init()`                                                | Liest localStorage, öffnet bei Bedarf das Banner (idempotent)                        |
| `has(id)`                                               | Darf der Dienst laden? (dauerhaft, nur diese Sitzung oder ohne Einwilligungspflicht) |
| `hasCategory(cat)`                                      | Sind alle einwilligungspflichtigen Dienste der Kategorie erlaubt?                    |
| `allowOnce(id)`                                         | Nur für diese Sitzung erlauben                                                       |
| `allow(id)`                                             | Dauerhaft erlauben und speichern                                                     |
| `allowCategory(cat)`                                    | Ganze Kategorie erlauben                                                             |
| `acceptAll()` / `rejectAll()`                           | Alles erlauben / ablehnen und speichern                                              |
| `save(services)`                                        | Auswahl `{ id: boolean }` speichern                                                  |
| `openSettings()`                                        | Banner öffnen (Footer-Link)                                                          |
| `close()`                                               | Banner schließen, nur möglich, wenn schon entschieden wurde                          |
| `decisions`, `decided`, `ready`, `bannerOpen`, `needed` | Reaktiver Zustand                                                                    |

---

## Embeds

Import aus `#lib/components/embeds`. Alle Embeds zeigen vor der Einwilligung einen Platzhalter mit Hinweis, „Inhalt laden“ (nur diesmal) und „… immer erlauben“.

### EmbedGate

Basis aller Embeds: rendert `children` erst, wenn `consent.has(service)` gilt.

| Prop        | Typ       | Default               | Beschreibung                                      |
| ----------- | --------- | --------------------- | ------------------------------------------------- |
| `service`   | `string`  | –                     | Dienst-ID aus der Registry                        |
| `name`      | `string`  | Name aus Registry     | Anzeigename im Platzhalter                        |
| `provider`  | `string`  | Anbieter aus Registry | Für den Hinweistext                               |
| `aspect`    | `string`  | `'16 / 9'`            | Seitenverhältnis (`aspect-ratio`)                 |
| `loadLabel` | `string`  | `'Inhalt laden'`      | Beschriftung des Lade-Buttons                     |
| `poster`    | `string`  | –                     | Hintergrundbild des Platzhalters (40 % Deckkraft) |
| `class`     | `string`  | `''`                  | Klassen                                           |
| `children`  | `Snippet` | –                     | Der eigentliche Inhalt (meist ein `<iframe>`)     |

Im Dev-Modus warnt die Konsole, wenn der Dienst unbekannt oder nicht aktiv ist.

### YouTube

| Prop     | Typ      | Default    | Beschreibung           |
| -------- | -------- | ---------- | ---------------------- |
| `id`     | `string` | –          | Video-ID               |
| `title`  | `string` | –          | Pflicht (iFrame-Titel) |
| `start`  | `number` | –          | Startsekunde           |
| `poster` | `string` | –          | Vorschaubild           |
| `aspect` | `string` | `'16 / 9'` | Seitenverhältnis       |

Lädt über `youtube-nocookie.com` mit `rel=0`.

### GoogleMap

| Prop     | Typ      | Default          | Beschreibung     |
| -------- | -------- | ---------------- | ---------------- |
| `query`  | `string` | –                | Adresse oder Ort |
| `title`  | `string` | `Karte: <query>` | iFrame-Titel     |
| `zoom`   | `number` | `15`             | Zoomstufe        |
| `aspect` | `string` | `'4 / 3'`        | Seitenverhältnis |

### OsmMap

| Prop     | Typ      | Default   | Beschreibung                          |
| -------- | -------- | --------- | ------------------------------------- |
| `lat`    | `number` | –         | Breitengrad                           |
| `lon`    | `number` | –         | Längengrad                            |
| `zoom`   | `number` | `15`      | Zoomstufe (bestimmt die Bounding-Box) |
| `title`  | `string` | `'Karte'` | iFrame-Titel                          |
| `aspect` | `string` | `'4 / 3'` | Seitenverhältnis                      |

### IFrame

Universeller Ersatz für `<iframe>`. Erkennt den Dienst anhand der Adresse.

| Prop        | Typ                    | Default                              | Beschreibung                             |
| ----------- | ---------------------- | ------------------------------------ | ---------------------------------------- |
| `src`       | `string`               | –                                    | Adresse                                  |
| `title`     | `string`               | `'Eingebetteter Inhalt'`             | iFrame-Titel                             |
| `service`   | `string`               | aus `src` erkannt                    | Dienst erzwingen                         |
| `aspect`    | `string`               | aus `width`/`height`, sonst `16 / 9` | Seitenverhältnis                         |
| `poster`    | `string`               | –                                    | Vorschaubild                             |
| `loadLabel` | `string`               | –                                    | Beschriftung                             |
| `...rest`   | `HTMLIframeAttributes` | –                                    | `allow`, `allowfullscreen`, `sandbox`, … |

Je nach Adresse wird so gerendert:

| Ergebnis von `resolveEmbed()`      | Darstellung                                                        |
| ---------------------------------- | ------------------------------------------------------------------ |
| `internal` (eigene Domain/relativ) | Normales `<iframe>` ohne Gate                                      |
| `service`                          | `EmbedGate` mit dem erkannten Dienst                               |
| `unknown`                          | `EmbedGate` mit `extern:<host>`, nur „einmal laden“, Build-Warnung |

```svelte
<IFrame src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Titel" />
```

Normale `<iframe>`-Tags in `.svelte`-Dateien werden beim Kompilieren automatisch zu `IFrame` umgeschrieben (Ausnahme: `data-consent="off"`).

### consentEmbeds()

Attachment für Container mit `{@html}`-Inhalt aus Markdown. Ersetzt die Platzhalter `[data-consent-embed]`, die das rehype-Plugin erzeugt hat, durch `IFrame`-Komponenten und räumt beim Entfernen wieder auf.

```svelte
{#key html}
	<div {@attach consentEmbeds()}>{@html html}</div>
{/key}
```

`{#key}` sorgt dafür, dass das Attachment bei Seitenwechseln mit neuem HTML neu läuft.

---

## Recht

| Komponente      | Props                         | Zweck                                                                                                                                                  |
| --------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Address`       | `name`, `company?`, `address` | Postanschrift als `<p>` mit Zeilenumbrüchen                                                                                                            |
| `DraftNotice`   | –                             | Hinweis „Entwurf: vor Veröffentlichung rechtlich prüfen“, solange `site.legal.draft` gilt                                                              |
| `Imprint`       | –                             | Impressum nach § 5 DDG aus `site.owner` / `site.legal` (Register, USt-ID, MStV nur wenn gesetzt)                                                       |
| `PrivacyPolicy` | –                             | Datenschutzerklärung: Verantwortlicher, Hosting & notwendige Dienste, Einwilligungsverwaltung, optionale Dienste je Kategorie, Kontaktformular, Rechte |

Rendern innerhalb von `PageTemplate` (also in `prose`) und nutzen deshalb einfache HTML-Elemente ohne eigene Stile.

---

## Motion-Helfer (`#lib/motion`)

GSAP + ScrollTrigger als Svelte-Attachments. Alle Helfer räumen sich beim Entfernen selbst auf (`gsap.matchMedia().revert()`) und laufen standardmäßig **nur ohne** `prefers-reduced-motion`.

Gemeinsame Optionen (`AnimateOptions`):

| Option                 | Typ       | Default | Beschreibung                                          |
| ---------------------- | --------- | ------- | ----------------------------------------------------- |
| `respectReducedMotion` | `boolean` | `true`  | `false` = auch bei reduzierter Bewegung animieren     |
| `media`                | `string`  | –       | Zusätzliche Media Query, z. B. `'(min-width: 768px)'` |

### `reveal(options)`

Einblenden beim Scrollen.

| Option     | Default        | Beschreibung                             |
| ---------- | -------------- | ---------------------------------------- |
| `targets`  | –              | Selektor für Kinder (dann mit `stagger`) |
| `x` / `y`  | `0` / `32`     | Startversatz in px                       |
| `scale`    | `1`            | Startskalierung                          |
| `duration` | `0.8`          | Sekunden                                 |
| `delay`    | `0`            | Sekunden                                 |
| `stagger`  | `0.08`         | Versatz zwischen Kindern                 |
| `ease`     | `'power2.out'` | GSAP-Easing                              |
| `start`    | `'top 85%'`    | ScrollTrigger-Start                      |
| `once`     | `true`         | Nur einmal abspielen                     |

### `parallax({ speed = 0.2, axis = 'y' })`

Verschiebt das Element beim Durchscrollen um `speed × 100 %` (`scrub`).

### `timeline(build, { scroll })`

Eigene GSAP-Timeline. `scroll: true` startet sie bei `top 80%`. Alternativ ein eigenes ScrollTrigger-Objekt übergeben.

### `animate(setup, options)`

Basis für alles Eigene: `setup(element, { gsap, ScrollTrigger })`, optional mit Rückgabe einer Aufräumfunktion.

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

> Aktuell nutzt noch keine Seite die Motion-Helfer – sie stehen für Hero- und Referenz-Animationen bereit (siehe [Roadmap](roadmap.md)).

---

## Icons

Icons kommen aus [`@lucide/svelte`](https://lucide.dev/icons/). Jedes Icon ist eine eigene Komponente, nur importierte Icons landen im Bundle. Sie erben `currentColor`.

```svelte
<script lang="ts">
	import { ArrowRight, Mail } from '@lucide/svelte';
</script>

<Button href="/kontakt" iconEnd={ArrowRight}>Kontakt</Button>
<Button variant="secondary" iconStart={ArrowLeft}>Zurück</Button>
<Mail class="size-5 text-primary-600" strokeWidth={1.5} aria-hidden="true" />
```

| Kontext                      | Größe    |
| ---------------------------- | -------- |
| In `Button size="sm"`, Text  | `size-4` |
| Header-Buttons, Karten-Pfeil | `size-5` |

Dekorative Icons immer mit `aria-hidden="true"`. Steht ein Icon allein, braucht das Element ein `aria-label` oder einen `sr-only`-Text.
