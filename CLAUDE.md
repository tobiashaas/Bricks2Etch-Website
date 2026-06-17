# Bricks2Etch — Projekt-Regeln

Statische HTML/CSS/JS-Umsetzung des Bricks2Etch-Designs. **Zielplattform: Etch (WordPress) + Automatic.css (ACSS 4).** Jede CSS-Zeile muss so geschrieben sein, dass sie 1:1 in Etch + ACSS funktioniert. Diese Regeln sind verbindlich.

- `index.html` — Marketing-Landing (Klassen `.mkt-*`, ACSS-Token-Vokabular)
- `plugin.html` — Migrations-Wizard (Klassen `.efs-*`, DS-Token-Vokabular)
- DS-Komponenten `.b2e-*` in `assets/css/ds.css`

---

## 1. CSS-Authoring (hart)

- **Strict BEM**: `block`, `block__element`, `block--modifier`. Keine Utility-Suppe in eigenen Komponenten.
- **Modernes natives CSS-Nesting** — **kein SCSS**. Natives Nesting konkateniert NICHT: `&__element` ist **ungültig**. Jede BEM-Klasse ist ein eigener Selektor; mit `&` werden **nur** verschachtelt:
  - Zustände/Pseudo: `&:hover`, `&.is-on`, `&:focus-visible`
  - Nachfahren/Kontext: `& svg`, `& .ok`, `[data-direction="flow"] &`
  ```css
  /* RICHTIG */
  .mkt-card { padding: var(--space-l); }
  .mkt-card__title { font-size: var(--h3); }
  .mkt-card:hover { … }            /* oder verschachtelt: .mkt-card { &:hover {…} } */

  /* FALSCH (SCSS-Stil, bricht in Etch) */
  .mkt-card { &__title { … } }
  ```
- Keine `@import`, kein Tooling-Build vorausgesetzt. CSS muss roh funktionieren.

### Spacing (ACSS-Denkweise — hart)
- **Abstände zwischen Elementen = `gap` auf dem Flex/Grid-Container.** **Kein** `margin-top`/`padding-top` zum Stapeln von Geschwistern. Wenn Abstand fehlt → Eltern auf `display:flex/grid` + `gap` setzen (ggf. Wrapper im HTML), nicht Kind-Margins.
  ```css
  /* RICHTIG */            .stack { display:flex; flex-direction:column; gap:var(--space-m); }
  /* FALSCH */             .stack__child { margin-top: 24px; }
  ```
- **Immer `--space-*`-Tokens, nie px** für gap/padding/margin. Für Werte unterhalb der Skala (kleinster Token ≈13px) **Token-Arithmetik**: `calc(var(--space-xs) / 2)` (~6px), `calc(var(--space-s) / 2)` (~9px). Genauso `calc(var(--content-gap) / 2)`, `* 2` etc. — so ist ACSS gebaut.
- **Grids nutzen die ACSS-Grid-Gap-Variablen**, nicht `--space-*` direkt:
  - `--grid-gap` (= `--space-m`) für Grid-Layouts · `--content-gap` (= `--space-m`) für Inhalts-Gruppen · `--container-gap` (= `--space-xl`) für Section-Block-Rhythmus.
  - Abweichende Grid-Abstände per **lokalem Override** der Variable (ACSS-Pattern), nicht durch ein anderes Token:
    ```css
    .mkt-hero__grid { --grid-gap: var(--space-xl); gap: var(--grid-gap); }
    ```
- Erlaubte px-Ausnahmen: optische 1–2px-Korrekturen (Icon-Baseline), Icon-/Border-/Font-Größen, absolute Positions-Anker. **Nicht** für Layout-Rhythmus.
- ACSS-Spacing-Skala ist groß/fluid (live: `--space-m` 24→30px, `--space-l` 32→45px). Bei der Token-Wahl am Zielwert orientieren, nicht am Namen.

### Etch-Struktur (Sections & Container)
- Layout-Gerüst über **Etch-Data-Attribute**, nicht eigene Klassen: `<section data-etch-element="section">` (full-width Flex-Column, zentriert) → `<div data-etch-element="container">` (max `--content-width`, zentriert). Die **Attribute migrieren** nach Etch; die zugehörigen Basis-Styles **nicht** — sie liegen provisorisch in `assets/css/vendor/etch-scaffold.css` (wie die ACSS-Engine; existieren in Etch nativ, **nie editieren/migrieren**).
- Eigene `.mkt-*`-Klassen liefern nur das Spezifische (Padding, Background, Grid). Breite/Zentrierung kommt aus dem Container-Attribut — **kein** `max-width`/`margin-inline:auto` auf eigenen Wrappern.
- Container sind per Default `flex-direction: column`. Horizontale Container (Nav-Bar, Footer-Base) setzen explizit `flex-direction: row` (Etch-Äquivalent „Container horizontal").
- **Section-Padding (Block) + Gutter (Inline) kommen von ACSS**, nicht von eigenen Klassen: provisorisch `:where([data-etch-element="section"]) { padding-block: var(--section-padding-block); padding-inline: var(--gutter); }` in `etch-scaffold.css`. **Kein** `padding`/`padding-inline` auf `.mkt-section`/`.mkt-container`/`.mkt-hero`/`.mkt-footer`. Der Header (`<header>`, keine Section) bekommt den Gutter via `padding-inline: var(--gutter)`.

### Layout & Responsiveness (hart)
- **Grids brechen sich selbst um** via `repeat(auto-fit, minmax(min(100%, <basis>), 1fr))` — **keine Media Query** für Spaltenzahl. Media Queries nur, wenn ein Layout bewusst **asymmetrische** Spaltenverhältnisse behält (dann dokumentieren).
- **Ausrichtung: links ist Default.** Kein `--left`-Modifier. Zentrierung ist die Ausnahme → `--center`-Modifier.
- **Zeilenlänge/`max-width` auf `<p>`/`<hx>`-Ebene** (`max-inline-size`, ch-basiert), **nicht** als `max-width` auf Container/Wrapper. Global wie ACSS: `:where(body) p { max-inline-size: ~62ch }`; Komponenten überschreiben nur, wo bewusst schmaler.

## 2. ACSS-Token-Vokabular (nur diese Namen)

Marketing/Site-Layer (`.mkt-*`) wird **ausschließlich gegen ACSS-Variablennamen** authored. Erlaubt:

- **Farbe**: `--primary`, `--secondary` + Shades `-ultra-light`, `-light`, `-semi-light`, `-semi-dark`, `-dark`, `-ultra-dark`, `-hover`. Status: `--success/--warning/--danger/--info`. Flächen: `--bg-ultra-light/-light/-dark/-ultra-dark`, `--white`, `--black`, `--neutral*`.
- **Text**: `--text-color`, `--heading-color`, `--text-light/-dark`, `--text-dark-muted`, `--link-color`.
- **Typo**: `--text-xs/-s/-m/-l/-xl/-xxl`, `--h1`…`--h6`, `--text-font-family`, `--heading-font-family`.
- **Spacing**: `--space-xs/-s/-m/-l/-xl/-xxl`.
- **Layout**: `--gutter`, `--content-width`, `--content-width-safe`, `--section-space-*`.
- **Radius**: `--radius`, `--radius-pill`. **Fokus**: `--focus-color/-width/-offset`.

> Marke: **Etch = `--primary` (Teal)** · **Bricks = `--secondary` (Gelb)**. Dark ist Default.
> Das DS/Plugin-Layer (`.b2e-*`/`.efs-*`) behält bewusst sein eigenes `--efs-*`/`--accent`-Vokabular; ACSS-Namen dort NICHT erzwingen.

## 3. ACSS-4-Spezifika (strikt — sonst bricht es live)

1. **KEINE `-trans-*`-Tokens.** ACSS 4.x hat alle Transparenz-Variablen (`--primary-trans-10` …) entfernt. Für Transparenzen **immer `color-mix()`** oder Relative Color Syntax verwenden:
   ```css
   background: color-mix(in oklab, var(--primary) 14%, transparent);
   ```
   `acss-tokens.css` enthält **keine** `-trans-*`-Tokens mehr — keine neu hinzufügen.
2. **Fluid Type & Spacing via `clamp()`** — niemals feste px-Schriftgrößen in Komponenten. Größen kommen aus `--text-*`/`--h*`/`--space-*`.
3. **Farben in OKLCH.** Shades werden von ACSS aus der Basis generiert und für Dark **automatisch invertiert** (per `light-dark()`). Im Dashboard setzt man **nur Base + Hover** (pro Theme nur L/C, Hue wird vererbt). Shade-Werte nicht von Hand „korrigieren".
4. **Theming via `color-scheme` + `light-dark()`**, Dark = Default (`.scheme--dark`). Keine eigenen `@media (prefers-color-scheme)`-Farbblöcke für Tokens.
5. **Sections/Layout**: ACSS rc-3 legt Content-Grid auf jede `<section>` (`padding-inline:0`, Content in der `content`-Spalte). Neue Section-Layouts ACSS-kompatibel bauen (Content-Grid oder `.content-grid--off`), nicht gegen das Grid mit eigenen Containern kämpfen.

## 4. Token-Quellen (Source of Truth)

- **`assets/css/vendor/automatic.css`** = die ACSS-Engine/Regeln (aktuell **rc-3**). **Niemals editieren** — bei Update durch frische Live-Datei ersetzen.
- Live emittiert ACSS seine Variablen **inline im Seiten-`<head>`** (nicht in `automatic.css`). Quelle der Wahrheit = **ACSS-Dashboard**.
- **`assets/css/tokens/acss-tokens.css`** = 1:1-Spiegel der Dashboard-Werte für den Standalone. Bei Token-Änderungen: erst Dashboard, dann diese Datei verbatim nachziehen (aus `https://bricks2etch.com/` HTML auslesen — Cache-Buster + `Cache-Control: no-cache`, sonst alter WP-Cache).
- Werte erfinden ist verboten. Wenn ein ACSS-Default unbekannt ist: aus Live/Dashboard holen, nicht raten. ACSS-Doku nur unter **`docs.automaticcss.com` (V4!)** prüfen — V3 ist veraltet.

## 5. Accessibility (WCAG AA, verbindlich)

- Text-Kontrast ≥ **4.5:1** (normal), ≥ **3:1** (≥24px/≥18.7px bold, UI/Borders). Bei Farbänderungen Kontrast **nachrechnen** (oklch→sRGB), nicht schätzen.
- **Buttons**: auf hellem `--primary`/`--secondary` immer **dunklen Text** (ACSS-Default `…-ultra-light` ist auf hellem Teal/Gelb unlesbar — vgl. Button-Ink-Override in `acss-tokens.css`).
- `:focus-visible` immer sichtbar (`--focus-color`). `prefers-reduced-motion` respektieren (Animationen abschalten).
- Keine hartcodierten Hex-Farben in Komponenten — Tokens verwenden (theme-/kontrast-fähig).

## 6. Sonstiges

- Icons: Lucide. Schrift: Clash Grotesk (self-hosted). Dark = Default.
- Animationen via Motion (motion.dev) — siehe `.mcp.json`/Motion-MCP.
- Sprache der Antworten an den User: **Deutsch** (Code-Identifier im Original).
