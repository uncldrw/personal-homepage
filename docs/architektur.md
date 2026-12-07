# Architektur

Dieses Dokument erklärt, wie die Teile des Projekts zusammenspielen: was beim Build passiert, was ausgeliefert wird und was im Browser läuft.

- [1. Überblick in drei Schichten](#1-überblick-in-drei-schichten)
- [2. Routen](#2-routen)
- [3. Datenfluss: Markdown → HTML](#3-datenfluss-markdown--html)
- [4. Datenfluss: Consent](#4-datenfluss-consent)
- [5. Datenfluss: Kontaktformular](#5-datenfluss-kontaktformular)
- [6. Header: Blur und Hell/Dunkel-Erkennung](#6-header-blur-und-helldunkel-erkennung)
- [7. Modulabhängigkeiten](#7-modulabhängigkeiten)
- [8. SvelteKit-3-Besonderheiten](#8-sveltekit-3-besonderheiten)
- [9. Designentscheidungen](#9-designentscheidungen)

---

## 1. Überblick in drei Schichten

```mermaid
flowchart TB
    subgraph BUILD["Build-Zeit (Node, Vite)"]
        SITE["src/lib/config/site.ts<br/>defineSite() + Zod"]
        CC["Content Collections<br/>content/**/*.md → Zod → HTML"]
        REHYPE["rehype-consent-embeds<br/>iframe → Platzhalter-div"]
        PRE["Preprocessor consent-iframes<br/>&lt;iframe&gt; → &lt;ConsentIFrame&gt;"]
        DETECT["Plugin detect-services<br/>scannt src/ + content/"]
        VIRT["virtual:detected-services"]
        CC --> REHYPE
        DETECT --> VIRT
        SITE --> DETECT
    end

    subgraph OUT["Auslieferung (Vercel)"]
        HTML["Prerendertes HTML<br/>/, /[slug], /referenzen/**, /impressum, /datenschutz"]
        FN["Serverless Function fra1<br/>/kontakt (Form Action)"]
    end

    subgraph CLIENT["Browser"]
        CONSENT["ConsentManager<br/>consent.svelte.ts"]
        OVERLAY["OverlayManager<br/>overlay.svelte.ts"]
        ATTACH["Attachments<br/>consentEmbeds(), reveal(), …"]
    end

    BUILD --> OUT
    OUT --> CLIENT
    FN -->|Resend API| MAIL["E-Mail an CONTACT_TO_EMAIL"]
```

| Schicht        | Läuft wann          | Wichtigste Dateien                                                                               |
| -------------- | ------------------- | ------------------------------------------------------------------------------------------------ |
| **Build-Zeit** | `npm run dev/build` | `vite.config.ts`, `content-collections.ts`, `vite/*.ts`, `src/lib/config/*`                      |
| **Server**     | Nur `POST /kontakt` | `src/routes/kontakt/+page.server.ts`, `src/lib/server/contact.ts`, `src/env.ts`                  |
| **Browser**    | Nach dem Laden      | `src/lib/consent/consent.svelte.ts`, `src/lib/components/overlay/overlay.svelte.ts`, Komponenten |

Alle anderen Seiten sind nach dem Build **reines HTML + CSS + ein wenig JS für die Hydration**. Es gibt keinen Server-Code, der bei Seitenaufrufen läuft.

---

## 2. Routen

`src/routes/+layout.ts` setzt `export const prerender = true` für alles. Nur `/kontakt` schaltet das ab.

| URL                  | Dateien                                           | Datenquelle                                      | Prerender |
| -------------------- | ------------------------------------------------- | ------------------------------------------------ | --------- |
| `/`                  | `+page.svelte`, `+page.ts`                        | `allSections` + `featuredProjects()`             | ja        |
| `/<slug>`            | `[slug]/+page.svelte`, `[slug]/+page.ts`          | `allPages` (`entries()` liefert alle Slugs)      | ja        |
| `/referenzen`        | `referenzen/+page.svelte`, `+page.ts`             | `projects`, `projectTags()`                      | ja        |
| `/referenzen/<slug>` | `referenzen/[slug]/+page.svelte`, `+page.ts`      | `findProject()` → Projekt + Vorgänger/Nachfolger | ja        |
| `/impressum`         | `impressum/+page.svelte`                          | `site.owner`, `site.legal`                       | ja        |
| `/datenschutz`       | `datenschutz/+page.svelte`                        | `site` + aktive Dienste                          | ja        |
| `/kontakt`           | `kontakt/+page.svelte`, `kontakt/+page.server.ts` | Form Action `default`                            | **nein**  |

**Wichtig:** Statische Routen gewinnen gegen `[slug]`. Eine Datei `content/pages/impressum.md` würde also nie angezeigt. `impressum`, `datenschutz`, `kontakt` und `referenzen` sind als Slugs daher tabu.

Das Layout (`+layout.svelte`) rendert für jede Seite:

```
<a href="#main">Zum Inhalt springen</a>
<div class="flex min-h-screen flex-col">
  <Header />
  <main id="main" tabindex="-1">…Seite…</main>
  <Footer />
</div>
<ServiceAssets />   ← lädt Stylesheets/Skripte erlaubter Dienste in <head>
<ConsentBanner />
```

`prerender.handleUnseenRoutes: 'ignore'` in `vite.config.ts` sorgt dafür, dass Routen, die der Crawler nicht über Links findet (z. B. `/kontakt`), den Build nicht abbrechen.

---

## 3. Datenfluss: Markdown → HTML

```mermaid
sequenceDiagram
    participant MD as content/sections/02-about.md
    participant CC as Content Collections
    participant Z as Zod-Schema
    participant R as rehype-consent-embeds
    participant G as .content-collections/generated
    participant L as +page.ts (load)
    participant P as +page.svelte

    MD->>CC: Datei geändert / Build
    CC->>Z: Frontmatter prüfen
    Z-->>CC: Fehler → Build bricht mit Datei + Feld ab
    CC->>R: compileMarkdown(allowDangerousHtml)
    R-->>CC: iframe ersetzt durch Platzhalter-div (data-consent-embed)
    CC->>G: allSections / allPages / allProjects
    L->>G: import from '#content-collections'
    L->>P: sections (sortiert nach order, mit projects)
    P->>P: {@html section.html} + {@attach consentEmbeds()}
```

1. `content-collections.ts` definiert drei Collections (`pages`, `sections`, `projects`) mit Zod-Schemas.
2. `transform` erzeugt `html` per `compileMarkdown` und bei `pages`/`projects` den `slug` aus dem Dateinamen.
3. Das rehype-Plugin `vite/rehype-consent-embeds.ts` ersetzt jedes `<iframe src>` durch einen Platzhalter mit `data-*`-Attributen. **Im prerenderten HTML steht also kein iFrame** – vor der Einwilligung geht keine Anfrage an Dritte.
4. Das Ergebnis landet in `.content-collections/generated` (git-ignoriert) und wird über den Subpath-Import `#content-collections` geladen.
5. Die Seite rendert das HTML mit `{@html}` – unbedenklich, weil die Inhalte aus dem eigenen Repo stammen. Das Attachment `consentEmbeds()` sucht im Browser die Platzhalter und mountet dort die `IFrame`-Komponente.

---

## 4. Datenfluss: Consent

### 4.1 Welche Dienste sind aktiv? (Build-Zeit)

```mermaid
flowchart LR
    REG["registry.ts<br/>eingebaute Dienste"] --> CAT
    CUSTOM["site.services.custom"] --> CAT
    OVR["site.services.overrides"] --> CAT
    FONT["site.fonts.adobe"] --> CAT
    CAT["buildCatalog(site)<br/>catalog.ts"] --> ACT

    ALW["services.always + enabled"] --> ACT
    DET["virtual:detected-services<br/>(Komponenten, iFrames, service=…)"] --> ACT
    DEV["Dev-Modus: youtube, googleMaps,<br/>openStreetMap"] --> ACT
    DIS["services.disabled"] -->|entfernt| ACT

    ACT["activeServices<br/>active.ts"] --> CS["consentServices<br/>(requiresConsent)"]
    ACT --> AC["activeCategories"]
    CS --> VER["consentVersion =<br/>revision + sortierte IDs"]
```

`active.ts` wirft beim Start einen Fehler, wenn eine ID in der Config keinem Dienst im Katalog entspricht.

### 4.2 Entscheidung des Besuchers (Browser)

```mermaid
sequenceDiagram
    participant B as ConsentBanner
    participant C as consent (ConsentManager)
    participant LS as localStorage["consent"]
    participant SA as ServiceAssets
    participant EG as EmbedGate
    participant W as window

    B->>C: onMount → init()
    C->>LS: gespeicherte Entscheidung lesen
    alt version passt zu consentVersion
        LS-->>C: services {id: bool}
        C->>C: decided = true, Banner zu
    else keine / veraltete Entscheidung
        C->>C: bannerOpen = needed
    end
    C->>W: CustomEvent "consent:change"
    B->>C: acceptAll() / rejectAll() / save(auswahl)
    C->>LS: {version, timestamp, services}
    C->>W: CustomEvent "consent:change"
    C-->>SA: has(id) → <link>/<script> in <head>
    C-->>EG: has(id) → iFrame statt Platzhalter
    EG->>C: allowOnce(id) (nur diese Sitzung) / allow(id) (dauerhaft)
```

Ändert sich `site.consent.revision` oder kommt ein neuer einwilligungspflichtiger Dienst dazu, ändert sich `consentVersion`. Die gespeicherte Entscheidung wird dann ignoriert und das Banner erscheint erneut.

Details: [Consent & Recht](consent-und-recht.md).

---

## 5. Datenfluss: Kontaktformular

```mermaid
sequenceDiagram
    participant U as Browser
    participant A as Form Action (+page.server.ts)
    participant Z as Zod
    participant S as sendContactMessage()
    participant R as Resend

    U->>A: POST /kontakt (mit oder ohne JS)
    A->>A: Honeypot "website" gefüllt? → {success: true}, nichts senden
    A->>Z: name, email, message, privacy
    alt ungültig
        Z-->>A: fieldErrors
        A-->>U: fail(400, {errors, values}) – Eingaben bleiben erhalten
    else gültig
        A->>S: {name, email, message}
        alt Env-Variablen fehlen
            S->>S: console.warn(Nachricht), return
        else konfiguriert
            S->>R: emails.send(replyTo = Absender)
            R-->>S: error?
        end
        alt Fehler
            A-->>U: fail(500, {sendError, values}) → Hinweis mit E-Mail-Adresse
        else ok
            A-->>U: {success: true} → Dankestext (role="status")
        end
    end
```

- `use:enhance` macht daraus ohne Neuladen eine AJAX-Anfrage. Ohne JavaScript funktioniert dasselbe als klassischer POST.
- Umgebungsvariablen sind in `src/env.ts` mit `defineEnvVars` typisiert und werden über `$app/env/private` gelesen. Sie gelangen nie in den Client.
- **Achtung:** Fehlen die Variablen, meldet das Formular Erfolg, die Nachricht steht aber nur im Server-Log. Das ist lokal praktisch, in Produktion gefährlich. Siehe [Roadmap](roadmap.md#bekannte-probleme).

---

## 6. Header: Blur und Hell/Dunkel-Erkennung

Der Header liegt **über** dem Seiteninhalt (`sticky top-0 -mb-header`). Damit der erste Block trotzdem nicht verdeckt wird, bekommt `main > :first-child` in `app.css` die Header-Höhe als `padding-top`. Farbige Hero-Flächen reichen so bis unter den Header.

```mermaid
flowchart LR
    S["scrollY ändert sich<br/>Route wechselt<br/>Fenstergröße ändert sich"] --> U["updateTheme()"]
    U --> Q["alle [data-header-theme]<br/>auf Höhe der Header-Mitte?"]
    Q -->|"…='dark'"| D["onDark = true → Logo text-surface"]
    Q -->|sonst| L["onDark = false → Logo text-ink"]
    S --> B["scrollY > 0 → GradientBlur active"]
```

- `Section` mit `tone="primary"` setzt automatisch `data-header-theme="dark"`. Eigene dunkle Flächen brauchen nur dieses Attribut.
- `themeReady` schaltet die Farb-Transition erst nach dem ersten Frame ein, damit das Logo beim Laden nicht sichtbar umblendet.
- Das Menü ist ein `<dialog id="site-menu">` über die volle Höhe. `html:has(#site-menu[open]) { overflow: hidden }` sperrt die Seite ohne JavaScript. Der Scrollbalken des Menüs sitzt an derselben Stelle wie der der Seite, dadurch springt nichts.

---

## 7. Modulabhängigkeiten

```mermaid
flowchart TD
    site["config/site.ts"] --> schema["config/schema.ts"]
    schema -.Typ.-> registry["consent/registry.ts"]
    catalog["consent/catalog.ts"] --> registry
    active["consent/active.ts"] --> catalog
    active --> site
    active --> virtual["virtual:detected-services"]
    store["consent/consent.svelte.ts"] --> active
    detect["vite/detect-services.ts"] --> catalog
    detect --> site

    Banner["ConsentBanner"] --> store
    Settings["ConsentSettings"] --> store
    Assets["ServiceAssets"] --> store
    Gate["EmbedGate"] --> store
    IFrame["IFrame"] --> active
    Privacy["PrivacyPolicy"] --> active
    Header --> site
    Footer --> site
    projects["projects/index.ts"] --> cc["#content-collections"]
```

Regeln, die sich daraus ergeben:

- **`site.ts` ist die einzige Quelle der Wahrheit.** Komponenten lesen daraus, schreiben aber nie hinein.
- **`catalog.ts` hat keine Svelte- oder Browser-Abhängigkeiten.** Deshalb kann es auch das Vite-Plugin in Node nutzen.
- **`consent.svelte.ts` und `overlay.svelte.ts` sind Singletons** mit `$state`. Sie existieren pro Browser-Tab einmal und sind beim Prerendering inaktiv (`browser`-Check).

---

## 8. SvelteKit-3-Besonderheiten

| Thema              | Umsetzung in diesem Projekt                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Konfiguration      | Es gibt **keine `svelte.config.js`**. Adapter, Preprocessor und Compiler-Optionen stehen in `vite.config.ts` → `sveltekit({…})`. |
| Runes-Modus        | Für alle eigenen Dateien erzwungen (`compilerOptions.runes`), `node_modules` bleiben unberührt.                                  |
| Imports            | Subpath-Imports aus `package.json`: `#lib`, `#lib/*`, `#content-collections`. `$lib` wird nicht verwendet.                       |
| Umgebungsvariablen | `defineEnvVars` in `src/env.ts` (mit Zod), Zugriff über `$app/env/private`.                                                      |
| Browser-Check      | `import { browser } from '$app/env'`.                                                                                            |
| Seitenzustand      | `page` aus `$app/state` (nicht mehr `$app/stores`).                                                                              |
| Attachments        | `{@attach …}` statt `use:` für eigene DOM-Helfer (`consentEmbeds`, GSAP-Helfer). `use:enhance` bleibt eine Action.               |

---

## 9. Designentscheidungen

| Entscheidung                                                          | Begründung                                                                                                                          |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Prerendering für alles außer Kontakt                                  | Maximale Geschwindigkeit, kein Server bei Seitenaufrufen, günstiges Hosting.                                                        |
| Markdown statt CMS                                                    | Versioniert im Git, keine Datenbank, keine Kosten. Zod schützt vor Tippfehlern im Frontmatter.                                      |
| Rechtstexte aus Config generiert                                      | Impressum und Datenschutz passen immer zu den tatsächlich genutzten Diensten. Ein vergessener YouTube-Abschnitt ist ausgeschlossen. |
| Diensterkennung per Quelltext-Scan                                    | Wer ein `<iframe>` oder `<YouTube>` einbaut, muss an nichts denken. Banner und Datenschutzerklärung passen sich an.                 |
| Natives `<dialog>` für Menü und Modals (auch Banner im Modus `modal`) | Fokusfalle, Escape, inaktiver Hintergrund und Fokus-Rückgabe kommen kostenlos vom Browser.                                          |
| localStorage statt Cookie für die Einwilligung                        | Es wird nichts an den Server übertragen. Für eine statische Seite reicht das.                                                       |
| Ein Singleton pro Zustand (`consent`, `overlay`)                      | Kein Store-Framework nötig, Runes-Klassen sind typisiert und reaktiv.                                                               |
