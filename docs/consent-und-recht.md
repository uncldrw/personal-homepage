# Consent & Recht

Wie die Website entscheidet, welche Drittanbieter-Dienste sie nutzt, wann sie fragen muss und wie daraus Cookie-Banner, Datenschutzerklärung und Impressum entstehen.

> Die Texte in Registry, Banner und Rechtstexten sind sorgfältig formulierte **Vorlagen**. Sie ersetzen keine Rechtsberatung. Solange `site.legal.draft` `true` ist, steht ein Entwurfshinweis über Impressum und Datenschutz.

- [1. Grundidee](#1-grundidee)
- [2. Die Dienste-Registry](#2-die-dienste-registry)
- [3. Wann ist ein Dienst aktiv?](#3-wann-ist-ein-dienst-aktiv)
- [4. Das Banner](#4-das-banner)
- [5. Eigenen Dienst hinzufügen](#5-eigenen-dienst-hinzufügen)
- [6. Embeds und iFrames](#6-embeds-und-iframes)
- [7. Speicherung, Versionierung, Events](#7-speicherung-versionierung-events)
- [8. Impressum und Datenschutzerklärung](#8-impressum-und-datenschutzerklärung)
- [9. Dev-Modus](#9-dev-modus)

---

## 1. Grundidee

```
Registry (was es gibt)  +  site.ts (was gewollt ist)  +  Quelltext-Scan (was genutzt wird)
                         ↓
                activeServices (was die Seite wirklich nutzt)
          ↙                    ↓                         ↘
   Cookie-Banner      Datenschutzerklärung       ServiceAssets / EmbedGate
 (nur bei Bedarf)     (Abschnitt pro Dienst)     (laden erst nach Zustimmung)
```

- Es gibt **ein** Verzeichnis aller Dienste mit allen rechtlich relevanten Angaben.
- Banner, Einstellungen und Datenschutzerklärung werden daraus erzeugt. Was nicht genutzt wird, taucht nirgends auf.
- **Das Banner erscheint nur, wenn mindestens ein aktiver Dienst eine Einwilligung braucht.** Eine Seite nur mit Hosting und Kontaktformular kommt ohne Banner aus.

---

## 2. Die Dienste-Registry

`src/lib/consent/registry.ts`

| ID              | Name                    | Kategorie                                        | Einwilligung   | Erkannt über                                                                |
| --------------- | ----------------------- | ------------------------------------------------ | -------------- | --------------------------------------------------------------------------- |
| `vercel`        | Vercel (Hosting)        | `essential`                                      | nein           | `services.always`                                                           |
| `resend`        | Resend (E-Mail-Versand) | `essential`                                      | nein           | `services.always`                                                           |
| `adobeFonts`    | Adobe Fonts             | `essential` → `functional` bei `requiresConsent` | konfigurierbar | `site.fonts.adobe`                                                          |
| `youtube`       | YouTube                 | `functional`                                     | ja             | `<YouTube>`, `youtube-nocookie.com/embed`, `youtube.com/embed`, `youtu.be/` |
| `googleMaps`    | Google Maps             | `functional`                                     | ja             | `<GoogleMap>`, `google.com/maps`, `maps.google.com/`, `google.de/maps`      |
| `openStreetMap` | OpenStreetMap           | `functional`                                     | ja             | `<OsmMap>`, `openstreetmap.org/export/embed`                                |

Jeder Eintrag (`ServiceDefinition`) enthält:

| Feld              | Pflicht | Inhalt                                                               |
| ----------------- | ------- | -------------------------------------------------------------------- |
| `id`              | ja      | Eindeutige ID                                                        |
| `name`            | ja      | Anzeigename                                                          |
| `category`        | ja      | `essential` · `functional` · `statistics` · `marketing`              |
| `requiresConsent` | ja      | Braucht eine Einwilligung?                                           |
| `provider`        | ja      | `{ name, address, privacyUrl }`                                      |
| `purpose`         | ja      | Zweck (Banner-Details und Datenschutzerklärung)                      |
| `data`            | ja      | Verarbeitete Daten                                                   |
| `legalBasis`      | ja      | Rechtsgrundlage; `consentBasis` als fertiger Text für Einwilligungen |
| `cookies`         | nein    | Hinweis zu Cookies/Local Storage                                     |
| `thirdCountry`    | nein    | Drittlandübermittlung; `usDpf` als fertiger Text für US-Anbieter     |
| `components`      | nein    | Svelte-Komponentennamen, an denen der Dienst erkannt wird            |
| `embeds`          | nein    | Adressmuster (ohne `https://`, ohne `www.`) für iFrames              |
| `assets`          | nein    | `{ stylesheets?, scripts?, preconnect? }`, die `ServiceAssets` lädt  |

**Kategorien** und ihre Standardtexte:

| Kategorie    | Label          | Beschreibung (gekürzt)                        |
| ------------ | -------------- | --------------------------------------------- |
| `essential`  | Notwendig      | Für den Betrieb erforderlich, nicht abwählbar |
| `functional` | Externe Medien | Videos, Karten, Schriften von Drittanbietern  |
| `statistics` | Statistik      | Nutzungsanalyse                               |
| `marketing`  | Marketing      | Anbieterübergreifende Personalisierung        |

Überschreibbar über `site.consent.categories`.

---

## 3. Wann ist ein Dienst aktiv?

Ein Dienst ist aktiv, wenn **mindestens eine** dieser Bedingungen zutrifft:

1. Er steht in `site.services.always` oder `site.services.enabled`.
2. Eine seiner `components` wird irgendwo in `src/` oder `content/` verwendet (z. B. `<YouTube`).
3. Ein iFrame in `src/` oder `content/` zeigt auf eines seiner `embeds`-Muster, oder ein `IFrame`/`EmbedGate` nennt ihn per `service="…"`.
4. Bei Adobe Fonts: `site.fonts.adobe` ist gesetzt.

… **und** er steht nicht in `site.services.disabled`.

Die Bedingungen 2 und 3 prüft das Vite-Plugin `vite/detect-services.ts`. iFrames mit unbekannter Adresse oder dynamischer `src={…}` meldet es beim Build als Warnung. Eine unbekannte ID in der Config ist ein harter Fehler: `Unbekannte Dienste in der Site-Konfiguration: …`.

**Aktueller Stand dieser Website (Build):** `vercel`, `resend`, `adobeFonts` (mit Einwilligung) und `youtube` (über das Video in `content/projects/keramik-shop.md`).

---

## 4. Das Banner

| Einstellung               | Wirkung                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------ |
| `consent.banner: 'bar'`   | Karte unten rechts, blockiert nichts. Escape schließt sie, sobald entschieden wurde. |
| `consent.banner: 'modal'` | Blockierender Dialog. Lässt sich ohne Entscheidung nicht schließen.                  |

Gestaltungsregeln, die rechtlich relevant sind:

- **„Ablehnen“ ist gleichwertig**: gleiche Größe, gleiche Ebene, direkt neben „Alles akzeptieren“, keine versteckten Wege.
- Kein Dienst mit Einwilligungspflicht lädt vor der Entscheidung.
- Die Einstellungen sind jederzeit über „Cookie-Einstellungen“ im Footer und in der Datenschutzerklärung erreichbar (Widerruf).
- Feingranulare Auswahl pro Kategorie und Dienst gibt es in `ConsentSettings`. Im Banner ist sie derzeit über `showTabs = false` ausgeblendet. Die Auswahl erfolgt dann über Ablehnen/Akzeptieren und über die Platzhalter der einzelnen Embeds.

---

## 5. Eigenen Dienst hinzufügen

Beispiel Vimeo in `site.ts`:

```ts
services: {
	always: ['vercel', 'resend'],
	custom: [
		{
			id: 'vimeo',
			name: 'Vimeo',
			category: 'functional',
			requiresConsent: true,
			provider: {
				name: 'Vimeo.com, Inc.',
				address: '330 West 34th Street, 10th Floor, New York, NY 10001, USA',
				privacyUrl: 'https://vimeo.com/privacy'
			},
			purpose: 'Wir binden Videos von Vimeo ein. Sie werden erst nach Ihrer Einwilligung geladen.',
			data: 'IP-Adresse, Geräte- und Browserinformationen, aufgerufene Seite.',
			legalBasis: 'Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG.',
			embeds: ['player.vimeo.com/video']
		}
	],
	overrides: {
		googleMaps: { purpose: 'Eigener Text …' }
	}
},
```

Danach werden `<iframe src="https://player.vimeo.com/video/…">` überall automatisch erkannt und geschützt, und Vimeo erscheint in Banner und Datenschutzerklärung.

**Skripte von Diensten** (z. B. Statistik) bringt man über `assets` mit:

```ts
assets: {
	preconnect: ['https://plausible.io'],
	scripts: ['https://plausible.io/js/script.js']
}
```

`ServiceAssets` bindet sie erst nach der Einwilligung ein (oder sofort, wenn `requiresConsent: false`).

---

## 6. Embeds und iFrames

Drei Wege, alle führen zum selben Platzhalter („Inhalt laden“ · „… immer erlauben“):

| Weg                     | Beispiel                                                                                | Mechanismus                                       |
| ----------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Fertige Komponente      | `<YouTube id="…" title="…" />`, `<GoogleMap query="…" />`, `<OsmMap lat={…} lon={…} />` | `EmbedGate`                                       |
| `<iframe>` in `.svelte` | `<iframe src="https://www.youtube-nocookie.com/embed/…">`                               | Preprocessor schreibt zu `IFrame` um              |
| `<iframe>` in Markdown  | dasselbe in `content/**/*.md`                                                           | rehype-Platzhalter + `consentEmbeds()` im Browser |

- Ausnahme für eigene Inhalte: `data-consent="off"` (nur `.svelte`). Adressen der eigenen Domain (`site.url`) und relative Pfade sind ohnehin frei.
- Dienst erzwingen: `service="vimeo"` (Svelte) bzw. `data-service="vimeo"` (Markdown).
- Unbekannte Adresse: Es gibt nur „einmal laden“ (`extern:<host>`), bis der Dienst registriert ist.

---

## 7. Speicherung, Versionierung, Events

**Speicherort:** `localStorage[site.consent.storageKey]` (Standard `consent`):

```json
{
	"version": "1:adobeFonts,youtube",
	"timestamp": "2026-12-07T18:00:00.000Z",
	"services": { "adobeFonts": true, "youtube": false }
}
```

- `version` = `site.consent.revision` + sortierte IDs aller einwilligungspflichtigen Dienste. Ändert sich eins davon, wird die gespeicherte Entscheidung verworfen und neu gefragt.
- „Einmal laden“ wird nur im Speicher gehalten (`sessionAllowed`) und gilt bis zum Neuladen.
- Nichts davon wird an einen Server übertragen.

**Event für eigene Skripte:**

```js
window.addEventListener('consent:change', (event) => {
	if (event.detail.services.youtube) {
		// YouTube ist erlaubt
	}
});
```

Das Event wird beim Start (`init`), nach jedem Speichern und nach „einmal laden“ ausgelöst.

---

## 8. Impressum und Datenschutzerklärung

Beide Seiten werden **zur Build-Zeit** aus der Konfiguration erzeugt:

| Seite          | Komponente      | Quellen                                                                            |
| -------------- | --------------- | ---------------------------------------------------------------------------------- |
| `/impressum`   | `Imprint`       | `site.owner`, `site.legal`                                                         |
| `/datenschutz` | `PrivacyPolicy` | `site.owner`, `site.legal`, `site.features`, `activeCategories`, `consentServices` |

Aufbau der Datenschutzerklärung:

1. Entwurfshinweis (solange `legal.draft`)
2. Verantwortlicher
3. Allgemeines (inkl. TLS)
4. Hosting und technisch notwendige Dienste (alle `essential`-Dienste)
5. Einwilligungsverwaltung (nur wenn es einwilligungspflichtige Dienste gibt) mit Link „Cookie-Einstellungen“
6. Ein Abschnitt pro weiterer Kategorie mit allen Diensten (Zweck, Daten, Cookies, Rechtsgrundlage, Drittland, Anbieter)
7. Kontaktformular und E-Mail (wenn `features.contactForm`)
8. Rechte der Betroffenen, Beschwerderecht (optional mit Aufsichtsbehörde)
9. „Stand: …“ (wenn `legal.lastUpdated`)

Vor dem Livegang: Angaben prüfen (lassen), `supervisoryAuthority` und `lastUpdated` setzen, `draft: false`.

---

## 9. Dev-Modus

Damit sich alles testen lässt, verhält sich `npm run dev` anders als der Build:

- YouTube, Google Maps und OpenStreetMap gelten **immer** als aktiv.
- Das Banner erscheint bei **jedem** Seitenaufruf. Gespeicherte Entscheidungen gelten trotzdem.
- `EmbedGate` warnt in der Konsole, wenn ein Dienst unbekannt oder nicht aktiv ist.

Um das Produktionsverhalten zu sehen: `npm run build && npm run preview`.
