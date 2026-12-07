# Inhalte pflegen

Alle Inhalte sind Markdown-Dateien unter `content/`. Für neue Seiten, Sektionen oder Referenzen muss kein Code angefasst werden. Beim Speichern im Dev-Modus aktualisiert sich die Seite sofort.

- [1. Überblick](#1-überblick)
- [2. Unterseiten (`content/pages`)](#2-unterseiten-contentpages)
- [3. Startseiten-Sektionen (`content/sections`)](#3-startseiten-sektionen-contentsections)
- [4. Referenzen (`content/projects`)](#4-referenzen-contentprojects)
- [5. Preispakete (`content/plans`)](#5-preispakete-contentplans)
- [6. Häufige Fragen (`content/faqs`)](#6-häufige-fragen-contentfaqs)
- [7. Markdown-Möglichkeiten](#7-markdown-möglichkeiten)
- [8. Bilder](#8-bilder)
- [9. Videos, Karten und andere iFrames](#9-videos-karten-und-andere-iframes)
- [10. Fehlermeldungen verstehen](#10-fehlermeldungen-verstehen)
- [11. Texte außerhalb von `content/`](#11-texte-außerhalb-von-content)

---

## 1. Überblick

| Ordner              | Wird zu                                  | Schema in `content-collections.ts` |
| ------------------- | ---------------------------------------- | ---------------------------------- |
| `content/pages/`    | Eigene Unterseite `/<dateiname>`         | `pages`                            |
| `content/sections/` | Sektion auf der Startseite               | `sections`                         |
| `content/projects/` | Referenz unter `/referenzen/<dateiname>` | `projects`                         |
| `content/plans/`    | Preispaket auf `/leistungen`             | `plans`                            |
| `content/faqs/`     | Frage im FAQ-Akkordeon auf `/leistungen` | `faqs`                             |

**Dateinamen:** Kleinbuchstaben, Bindestriche, keine Umlaute (`ueber-mich.md`). Bei `pages` und `projects` ist der Dateiname die URL.

---

## 2. Unterseiten (`content/pages`)

Aktuell liegt hier `ueber-mich.md` (→ `/ueber-mich`). Impressum und Datenschutz kommen **nicht** von hier, sie werden aus `site.ts` erzeugt.

```md
---
title: Über mich
description: Wer ich bin und wie ich arbeite.
---

## Werdegang

Text in **Markdown**.
```

→ erreichbar unter `/ueber-mich`. Für einen Link im Menü den Eintrag in `site.nav` ergänzen.

| Feld          | Typ    | Pflicht | Beschreibung                       |
| ------------- | ------ | ------- | ---------------------------------- |
| `title`       | string | ja      | `h1` und `<title>`                 |
| `description` | string | ja      | Meta-Description für Suchmaschinen |

**Reservierte Dateinamen** (eigene Routen haben Vorrang): `impressum`, `datenschutz`, `kontakt`, `referenzen`, `leistungen`.

---

## 3. Startseiten-Sektionen (`content/sections`)

Jede Datei ist eine Sektion. Die Reihenfolge bestimmt `order`, nicht der Dateiname (die Präfixe `01-`, `02-` helfen nur beim Sortieren im Editor).

```md
---
id: leistungen
order: 3
title: Leistungen
subtitle: Was ich für dich tun kann
tone: alt
cta:
  label: Jetzt anfragen
  href: /kontakt
---

- Websites für Vereine und Selbstständige
- Relaunch bestehender Seiten
- Barrierefreiheit und Performance
```

| Feld       | Typ                               | Pflicht | Beschreibung                                                             |
| ---------- | --------------------------------- | ------- | ------------------------------------------------------------------------ |
| `id`       | string                            | ja      | Anker, z. B. `about` → `/#about`. Muss eindeutig sein.                   |
| `order`    | number                            | ja      | Reihenfolge (aufsteigend)                                                |
| `title`    | string                            | ja      | Überschrift. Die **erste** Sektion bekommt automatisch das `h1`.         |
| `subtitle` | string                            | nein    | Unterzeile                                                               |
| `tone`     | `default` \| `alt` \| `primary`   | nein    | Weiß · Hellgrau · Primärfarbe mit heller Schrift (Header-Logo wird hell) |
| `block`    | `projects` \| `pricing` \| `faq`  | nein    | Fügt unter dem Text Referenzen, Preispakete oder das FAQ-Akkordeon ein   |
| `limit`    | positive Ganzzahl                 | nein    | Anzahl der Referenzen bzw. Fragen bei `projects`/`faq`                   |
| `cta`      | `{ label: string, href: string }` | nein    | Button unter dem Inhalt (auf `primary` automatisch `secondary`-Variante) |

Der Text darf leer sein, wie bei `04-projects.md`, das nur das Projekt-Raster und den Button zeigt.

### Aktuelle Sektionen

| Datei            | `id`         | `tone`    | Besonderheit                                    |
| ---------------- | ------------ | --------- | ----------------------------------------------- |
| `01-hero.md`     | `hero`       | `primary` | `h1`, CTA „Kontakt aufnehmen“                   |
| `02-about.md`    | `about`      | –         | Ziel des Header-Buttons, CTA zu `/ueber-mich`   |
| `03-services.md` | `leistungen` | `alt`     | Leistungsliste, CTA zu `/leistungen`            |
| `04-projects.md` | `projects`   | –         | `block: projects`, `limit: 3`                   |
| `05-faq.md`      | `faq`        | `alt`     | `block: faq`, `limit: 4`                        |
| `06-cta.md`      | `contact`    | `primary` | CTA „Nachricht schreiben“                       |

---

## 4. Referenzen (`content/projects`)

```md
---
title: Online-Shop für Keramik
summary: Kleiner Shop mit Fokus auf Ladezeit und mobile Bedienung.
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

## Ausgangslage

…
```

| Feld       | Typ      | Pflicht | Default | Beschreibung                                                               |
| ---------- | -------- | ------- | ------- | -------------------------------------------------------------------------- |
| `title`    | string   | ja      | –       | Titel (Karte, `h1`, `<title>`, `og:title`)                                 |
| `summary`  | string   | ja      | –       | Kurzbeschreibung für Karte, Teaser, Meta- und OG-Description               |
| `client`   | string   | nein    | –       | Kunde (Karte und Faktenleiste)                                             |
| `year`     | Ganzzahl | nein    | –       | Jahr (Karte, Faktenleiste, Sortierung)                                     |
| `role`     | string   | nein    | –       | Eigene Rolle                                                               |
| `tags`     | string[] | nein    | `[]`    | Leistungen; erzeugen den Filter auf `/referenzen`                          |
| `cover`    | string   | nein    | –       | Pfad unter `static/`, z. B. `/projects/keramik.jpg`. Ohne Bild: Initialen. |
| `coverAlt` | string   | nein    | `''`    | Alternativtext des Covers                                                  |
| `url`      | URL      | nein    | –       | Live-Projekt (Button „Projekt ansehen“, öffnet in neuem Tab)               |
| `featured` | boolean  | nein    | `false` | Auf der Startseite zeigen                                                  |
| `order`    | number   | nein    | `100`   | Sortierung (aufsteigend)                                                   |
| `draft`    | boolean  | nein    | `false` | `true` = nirgends anzeigen, auch keine Seite erzeugen                      |

- **Sortierung:** `order` ↑ → `year` ↓ → Titel alphabetisch.
- **Startseite:** zeigt `featured`-Projekte (begrenzt durch `limit` der Sektion). Ist keines `featured`, kommen die ersten nach Sortierung.
- **Filter:** erscheint auf `/referenzen`, sobald es mehr als einen Tag gibt.
- **Projektseite:** Faktenleiste (Kunde, Jahr, Rolle, Leistungen), Cover, Inhalt, Vor/Zurück-Navigation in Sortierreihenfolge.

---

## 5. Preispakete (`content/plans`)

Jede Datei ist ein Paket. Die Pakete erscheinen auf `/leistungen` (und in jeder Sektion mit `block: pricing`) mit einem Umschalter Monatlich/Jährlich. Der Text unter dem Frontmatter wird nicht angezeigt.

```md
---
name: Plus
description: Für Websites, die regelmäßig neue Inhalte bekommen.
priceMonthly: 59
priceYearly: 590
order: 2
highlighted: true
badge: Beliebt
features:
  - Alles aus Basis
  - 2 Stunden Änderungen pro Monat
cta:
  label: Plus anfragen
  href: /kontakt
---
```

| Feld           | Typ                               | Pflicht | Default | Beschreibung                                                    |
| -------------- | --------------------------------- | ------- | ------- | --------------------------------------------------------------- |
| `name`         | string                            | ja      | –       | Paketname (Überschrift der Karte)                               |
| `description`  | string                            | ja      | –       | Kurzbeschreibung unter dem Namen                                |
| `priceMonthly` | Zahl ≥ 0                          | ja      | –       | Preis pro Monat bei monatlicher Zahlung (Euro)                  |
| `priceYearly`  | Zahl ≥ 0                          | ja      | –       | Preis pro Jahr bei jährlicher Zahlung (Euro)                    |
| `features`     | string[]                          | nein    | `[]`    | Liste mit Häkchen                                               |
| `highlighted`  | boolean                           | nein    | `false` | Hebt die Karte hervor (Ring, gefüllter Button)                  |
| `badge`        | string                            | nein    | –       | Label über der Karte, z. B. „Beliebt“                           |
| `cta`          | `{ label: string, href: string }` | nein    | –       | Button am Kartenende                                            |
| `order`        | number                            | nein    | `100`   | Reihenfolge (aufsteigend)                                       |

- **Jährlich:** Unter dem Preis steht automatisch der Monatsanteil („entspricht 24,17 € pro Monat“). Der Reiter zeigt die größte Ersparnis aller Pakete („bis −17 %“).

---

## 6. Häufige Fragen (`content/faqs`)

Jede Datei ist eine Frage. Die Antwort ist der Markdown-Text. Alle Fragen erscheinen auf `/leistungen`, die ersten `limit` in Sektionen mit `block: faq`.

```md
---
question: Kann ich mir vorher Beispiele ansehen?
order: 6
block: projects
limit: 2
---

Gerne – hier zwei aktuelle Projekte.
```

| Feld       | Typ               | Pflicht | Default | Beschreibung                                                     |
| ---------- | ----------------- | ------- | ------- | ---------------------------------------------------------------- |
| `question` | string            | ja      | –       | Frage (Kopf des Akkordeon-Eintrags)                              |
| `order`    | number            | nein    | `100`   | Reihenfolge (aufsteigend)                                        |
| `block`    | `projects`        | nein    | –       | Zeigt unter der Antwort Referenz-Karten (wie auf der Startseite) |
| `limit`    | positive Ganzzahl | nein    | –       | Anzahl der Referenzen bei `block: projects`                      |

---

## 7. Markdown-Möglichkeiten

Standard-Markdown plus HTML (`allowDangerousHtml: true`):

- Überschriften `##`/`###` (nie `#`, das `h1` setzt die Seite)
- **Fett**, _kursiv_, [Links](https://example.com), Listen, Zitate `>`, Trennlinien `---`
- Zwei Leerzeichen am Zeilenende = Zeilenumbruch (z. B. für Adressen)
- Eigenes HTML, z. B. `<details>`, ist erlaubt

Gestaltet wird alles über `prose` (siehe [Design-System §3.3](design-system.md#33-markdown-prose)).

---

## 8. Bilder

Bilder liegen unter `static/` und werden mit absolutem Pfad eingebunden:

```
static/projects/keramik.jpg   →   cover: /projects/keramik.jpg
static/images/portrait.jpg    →   ![Porträt von Max](/images/portrait.jpg)
```

Empfehlungen: WebP/AVIF, Cover im Verhältnis **4 : 3** (Karte) bzw. **16 : 9** (Projektseite), lange Kante ≤ 2000 px, sprechender `coverAlt`.

---

## 9. Videos, Karten und andere iFrames

Ein ganz normales `<iframe>` im Markdown reicht. Es wird automatisch erst nach Einwilligung geladen:

```md
<iframe src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ" title="Einblick in die Werkstatt" allowfullscreen></iframe>
```

- Bekannte Anbieter (YouTube, Google Maps, OpenStreetMap) werden an der Adresse erkannt und erscheinen automatisch im Banner und in der Datenschutzerklärung.
- Für unbekannte Anbieter warnt der Build. Den Dienst unter `site.services.custom` eintragen (siehe [Consent & Recht](consent-und-recht.md#5-eigenen-dienst-hinzufügen)). Bis dahin gibt es nur „einmal laden“.
- Den Dienst ausdrücklich angeben: `<iframe data-service="vimeo" …>`.
- `title` immer setzen, Screenreader lesen ihn vor.

---

## 10. Fehlermeldungen verstehen

Ein falsches oder fehlendes Feld bricht `npm run build` ab (Exit-Code 1). Im Dev-Modus steht dieselbe Meldung im Terminal. Sie nennt Datei und Feld, z. B.:

```
[content-collections] Validation failed on content/sections/05-leistungen.md:
- order: Invalid input: expected number, received string
- tone: Invalid option: expected one of "default"|"alt"|"primary"
```

Häufige Ursachen:

| Fehler                              | Lösung                                                   |
| ----------------------------------- | -------------------------------------------------------- |
| `expected number, received string`  | Zahl ohne Anführungszeichen schreiben: `order: 3`        |
| `Invalid option: expected one of …` | Erlaubten Wert verwenden, z. B. `tone: alt`              |
| `Invalid URL`                       | `url` mit `https://` angeben                             |
| Feld fehlt                          | Pflichtfelder aus den Tabellen oben ergänzen             |
| YAML-Fehler bei `:` im Text         | Wert in Anführungszeichen setzen: `title: "Hallo: Welt"` |

---

## 11. Texte außerhalb von `content/`

Einige Texte stehen nicht in Markdown:

| Text                                         | Ort                                                           |
| -------------------------------------------- | ------------------------------------------------------------- |
| Seitenname, Beschreibung, Logo, Navigation   | `src/lib/config/site.ts`                                      |
| Titel/Intro der Referenzen-Übersicht         | `site.projects`                                               |
| Impressum, Datenschutzerklärung              | Generiert aus `site.owner`, `site.legal`, Diensten            |
| Kontaktseite (Einleitung, Labels, Meldungen) | `src/routes/kontakt/+page.svelte`, `+page.server.ts`          |
| Leistungsseite (Intro, Leistungskarten)      | `src/routes/leistungen/+page.svelte`                          |
| Cookie-Banner                                | `src/lib/components/consent/ConsentBanner.svelte`             |
| Kategorie-Beschriftungen im Banner           | `registry.ts` → überschreibbar über `site.consent.categories` |
