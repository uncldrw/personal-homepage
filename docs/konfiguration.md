# Konfiguration

Alles, was eine Website von einer anderen unterscheidet, steht in **`src/lib/config/site.ts`**. Die Datei ruft `defineSite({...})` auf und wird beim Start gegen das Zod-Schema in `src/lib/config/schema.ts` geprüft. Ein Fehler bricht Dev-Server und Build ab:

```
Ungültige Site-Konfiguration:
✖ Invalid email address
  → at owner.email
```

- [1. `site.ts` – alle Felder](#1-sitets--alle-felder)
- [2. Umgebungsvariablen](#2-umgebungsvariablen)
- [3. Vite- und SvelteKit-Konfiguration](#3-vite--und-sveltekit-konfiguration)
- [4. Build-Plugins](#4-build-plugins)
- [5. Deployment auf Vercel](#5-deployment-auf-vercel)
- [6. Werkzeuge](#6-werkzeuge)

---

## 1. `site.ts` – alle Felder

### Allgemein

| Feld          | Typ    | Pflicht | Default   | Wirkung                                                                             |
| ------------- | ------ | ------- | --------- | ----------------------------------------------------------------------------------- |
| `name`        | string | ja      | –         | Seitenname: `<title>`-Suffix, Footer-Copyright, Logo-Fallback                       |
| `logo`        | string | nein    | `name`    | Text-Logo im Header und Menü (aktuell `vonjay.`)                                    |
| `description` | string | ja      | –         | Meta-Description der Startseite und Fallback für Unterseiten                        |
| `url`         | URL    | ja      | –         | Live-Adresse. Entscheidet, welche iFrames als „intern“ gelten, Basis für `og:image` |
| `locale`      | string | nein    | `'de-DE'` | Reserviert für Datums-/Zahlenformate                                                |
| `email`       | E-Mail | ja      | –         | Öffentliche Kontaktadresse (Kontaktseite, Fehlermeldung des Formulars)              |

### Navigation

| Feld          | Typ                 | Pflicht | Wirkung                                                             |
| ------------- | ------------------- | ------- | ------------------------------------------------------------------- |
| `nav`         | `{ label, href }[]` | ja      | Links im Vollbild-Menü                                              |
| `footerLinks` | `{ label, href }[]` | ja      | Links im Footer (dahinter folgt automatisch „Cookie-Einstellungen“) |
| `headerCta`   | `{ label, href }`   | nein    | Hervorgehobener Button im Header neben „Menü“                       |

### Inhaber (`owner`) – Impressum & Datenschutz

| Feld                       | Typ    | Pflicht | Default         | Wirkung                                        |
| -------------------------- | ------ | ------- | --------------- | ---------------------------------------------- |
| `owner.name`               | string | ja      | –               | Name der verantwortlichen Person               |
| `owner.company`            | string | nein    | –               | Firma (über dem Namen)                         |
| `owner.address.street`     | string | ja      | –               | Straße und Hausnummer                          |
| `owner.address.postalCode` | string | ja      | –               | PLZ                                            |
| `owner.address.city`       | string | ja      | –               | Ort                                            |
| `owner.address.country`    | string | nein    | `'Deutschland'` | Land                                           |
| `owner.email`              | E-Mail | ja      | –               | Kontakt im Impressum                           |
| `owner.phone`              | string | nein    | –               | Telefon im Impressum                           |
| `owner.vatId`              | string | nein    | –               | USt-IdNr. (Abschnitt erscheint nur damit)      |
| `owner.registry`           | string | nein    | –               | Registereintrag (z. B. „Amtsgericht …, HRB …“) |

### Rechtliches (`legal`)

| Feld                         | Typ                  | Default                                         | Wirkung                                                                  |
| ---------------------------- | -------------------- | ----------------------------------------------- | ------------------------------------------------------------------------ |
| `legal.draft`                | boolean              | `true`                                          | Zeigt den Entwurfshinweis über Impressum und Datenschutz                 |
| `legal.editorial`            | `{ name, address? }` | –                                               | Verantwortlich nach § 18 Abs. 2 MStV (nur bei journalistischen Inhalten) |
| `legal.consumerDisputeNote`  | string               | Standardsatz „nicht bereit oder verpflichtet …“ | Abschnitt Verbraucherstreitbeilegung                                     |
| `legal.supervisoryAuthority` | `{ name, url }`      | –                                               | Zuständige Datenschutz-Aufsichtsbehörde                                  |
| `legal.lastUpdated`          | string               | –                                               | „Stand: …“ unter der Datenschutzerklärung                                |

### Dienste (`services`)

| Feld                 | Typ                      | Default | Wirkung                                                                  |
| -------------------- | ------------------------ | ------- | ------------------------------------------------------------------------ |
| `services.always`    | string[]                 | `[]`    | Immer aktiv, z. B. `['vercel', 'resend']`                                |
| `services.enabled`   | string[]                 | `[]`    | Zusätzlich aktiv, auch wenn die Erkennung sie nicht findet               |
| `services.disabled`  | string[]                 | `[]`    | Nie aktiv, auch wenn erkannt                                             |
| `services.custom`    | `ServiceDefinition[]`    | `[]`    | Eigene Dienste (Vimeo, Calendly, …)                                      |
| `services.overrides` | `Record<id, Partial<…>>` | `{}`    | Texte eingebauter Dienste anpassen (z. B. `purpose`, `provider.address`) |

Aufbau einer `ServiceDefinition`: [Consent & Recht §5](consent-und-recht.md#5-eigenen-dienst-hinzufügen).

### Einwilligung (`consent`)

| Feld                 | Typ                                         | Default     | Wirkung                                                 |
| -------------------- | ------------------------------------------- | ----------- | ------------------------------------------------------- |
| `consent.revision`   | Ganzzahl ≥ 0                                | `1`         | Hochzählen = alle Besucher werden neu gefragt           |
| `consent.storageKey` | string                                      | `'consent'` | Schlüssel im localStorage                               |
| `consent.banner`     | `'bar' \| 'modal'`                          | `'bar'`     | Schwebende Karte unten rechts oder blockierender Dialog |
| `consent.categories` | `{ [kategorie]: { label?, description? } }` | `{}`        | Beschriftungen der Kategorien überschreiben             |

### Schriften (`fonts`)

| Feld                          | Typ     | Default | Wirkung                                                                                                       |
| ----------------------------- | ------- | ------- | ------------------------------------------------------------------------------------------------------------- |
| `fonts.adobe.kitId`           | string  | –       | Adobe-Fonts-Kit; aktiviert den Dienst `adobeFonts` und lädt `use.typekit.net/<kitId>.css`                     |
| `fonts.adobe.requiresConsent` | boolean | `true`  | `true` = erst nach Einwilligung laden (Kategorie „Externe Medien“), `false` = sofort (berechtigtes Interesse) |

### Referenzen (`projects`)

| Feld                   | Typ    | Default                                | Wirkung                          |
| ---------------------- | ------ | -------------------------------------- | -------------------------------- |
| `projects.title`       | string | `'Referenzen'`                         | `h1` und Titel von `/referenzen` |
| `projects.description` | string | `'Ausgewählte Projekte und Arbeiten.'` | Meta-Description                 |
| `projects.intro`       | string | –                                      | Einleitungstext unter dem Titel  |

### Features (`features`)

| Feld                   | Typ     | Default | Wirkung                                                                                                         |
| ---------------------- | ------- | ------- | --------------------------------------------------------------------------------------------------------------- |
| `features.contactForm` | boolean | `true`  | Abschnitt „Kontaktformular“ in der Datenschutzerklärung. Die Route `/kontakt` bleibt unabhängig davon bestehen. |

---

## 2. Umgebungsvariablen

Definiert und dokumentiert in `src/env.ts` (`defineEnvVars` + Zod), Vorlage in `.env.example`. Gelesen nur serverseitig über `$app/env/private`.

| Variable             | Beispiel                                    | Wofür                                                 |
| -------------------- | ------------------------------------------- | ----------------------------------------------------- |
| `RESEND_API_KEY`     | `re_xxxxxxxx`                               | API-Key aus dem Resend-Dashboard                      |
| `CONTACT_FROM_EMAIL` | `Kontaktformular <kontakt@deine-domain.de>` | Absender; die Domain muss bei Resend verifiziert sein |
| `CONTACT_TO_EMAIL`   | `hallo@deine-domain.de`                     | Empfänger der Anfragen                                |

Alle drei sind optional. **Fehlt eine, wird die Anfrage nur in der Server-Konsole ausgegeben, und das Formular zeigt trotzdem „Danke“.** Lokal ist das praktisch, in Produktion müssen alle drei gesetzt sein.

Lokal: `.env` im Projektordner (git-ignoriert). Vercel: _Settings → Environment Variables_.

---

## 3. Vite- und SvelteKit-Konfiguration

SvelteKit 3 liest **keine `svelte.config.js`**. Alles steht in `vite.config.ts`:

```ts
plugins: [
	tailwindcss(),
	sveltekit({
		preprocess: [consentIframes()],                   // <iframe> → ConsentIFrame
		compilerOptions: { runes: /* true außer node_modules */ },
		adapter: adapter({ regions: ['fra1'] }),          // Vercel Frankfurt
		prerender: { handleUnseenRoutes: 'ignore' }
	}),
	contentCollections(),
	detectServices()                                     // virtual:detected-services
]
```

**Subpath-Imports** (`package.json` → `imports`):

| Import                 | Ziel                                      |
| ---------------------- | ----------------------------------------- |
| `#lib`                 | `src/lib/index.js`                        |
| `#lib/*`               | `src/lib/*`                               |
| `#content-collections` | `.content-collections/generated/index.js` |

**TypeScript** (`tsconfig.json`): erweitert `$app/tsconfig`, `strict: true`, prüft `src`, `vite` und die Konfigurationsdateien.

---

## 4. Build-Plugins

Alle drei liegen in `vite/` und sind kleine, eigenständige Dateien.

### `consentIframes(options)` – Svelte-Preprocessor

Schreibt `<iframe …>` in `.svelte`-Dateien beim Kompilieren zu `<ConsentIFrame …>` um und ergänzt den Import. `<script>`, `<style>` und Kommentare bleiben unberührt.

| Option      | Default                                         | Bedeutung         |
| ----------- | ----------------------------------------------- | ----------------- |
| `root`      | `process.cwd()`                                 | Projektwurzel     |
| `exclude`   | `['src/lib/components/embeds', 'node_modules']` | Nicht umschreiben |
| `component` | `'#lib/components/embeds/IFrame.svelte'`        | Ersatz-Komponente |

Opt-out pro Tag: `<iframe data-consent="off" …>`.

### `detectServices(options)` – Vite-Plugin

Scannt beim Start (und im Dev-Modus bei jeder Änderung) den Quelltext und stellt die gefundenen Dienst-IDs als `virtual:detected-services` bereit.

| Option       | Default                         | Bedeutung           |
| ------------ | ------------------------------- | ------------------- |
| `root`       | Vite-Root                       | Projektwurzel       |
| `dirs`       | `['src', 'content']`            | Zu scannende Ordner |
| `ignore`     | `['src/lib/components/embeds']` | Ausgenommen         |
| `extensions` | `['.svelte', '.md']`            | Dateitypen          |

Erkannt werden: Komponenten (`<YouTube`, `<GoogleMap`, `<OsmMap`), `service="…"` an `IFrame`/`EmbedGate` sowie statische `src` von iFrames. Warnungen gibt es für unbekannte iFrame-Adressen, unbekannte `service`-IDs und dynamische `src={…}`. Ändert sich die Liste im Dev-Modus, lädt die Seite komplett neu.

### `rehypeConsentEmbeds()` – rehype-Plugin

Wird in `content-collections.ts` an `compileMarkdown` übergeben. Ersetzt `<iframe src>` in Markdown durch `<div data-consent-embed data-src=… data-title=…>` mit Hinweistext. Übernommen werden `src`, `title`, `allow`, `referrerpolicy`, `sandbox`, `width`, `height`, `data-service` und `allowfullscreen`.

---

## 5. Deployment auf Vercel

- Adapter `@sveltejs/adapter-vercel`, Serverless-Region **`fra1`** (Frankfurt).
- Alle Seiten außer `/kontakt` liegen als statisches HTML im CDN. `/kontakt` läuft als Function.

1. Repository in Vercel importieren. Das Framework wird erkannt, weitere Build-Einstellungen sind nicht nötig.
2. Die drei Umgebungsvariablen setzen (Production und ggf. Preview).
3. Eigene Domain unter _Settings → Domains_ verbinden und `site.url` darauf anpassen.
4. Nach dem ersten Deployment das Kontaktformular live testen.

Ein anderer Host (Netlify, Cloudflare, Node) braucht nur einen anderen Adapter in `vite.config.ts`. Die Region-Option ist Vercel-spezifisch.

---

## 6. Werkzeuge

| Datei                 | Inhalt                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `prettier.config.js`  | Tabs, Single Quotes, kein Trailing Comma, 100 Zeichen; Plugins Svelte + Tailwind (Klassen sortiert anhand `src/app.css`)  |
| `.prettierignore`     | Lockfiles, `/static/`, `.content-collections`, `PROMPT.md`                                                                |
| `eslint.config.js`    | JS + typescript-eslint (**type-checked**) + Svelte + Prettier; `no-undef` aus, `svelte/no-navigation-without-resolve` aus |
| `.npmrc`              | `engine-strict=true`                                                                                                      |
| `.vscode/`            | Empfohlene Extensions (Svelte, Prettier, ESLint, Tailwind) und CSS-Zuordnung zu Tailwind                                  |
| `.claude/launch.json` | Startkonfiguration „dev“ auf Port 5173                                                                                    |
