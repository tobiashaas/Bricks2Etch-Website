# Bricks2Etch — Website + Plugin-Wizard

Statische Umsetzung des Bricks2Etch-Designs (Claude-Design-Handoff). Reines
HTML/CSS/JS, ohne Build-Schritt — vorbereitet für die spätere Portierung nach
**Etch (WordPress) + Automatic.css (ACSS)**.

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Marketing-Landingpage: Nav, Hero (mit **live eingebetteter** Plugin-Vorschau), Features, „How it works" (live mitlaufender Wizard), Benefits, Pricing, FAQ, Footer, SureCart-artiger Checkout → Vollbild-Wizard. |
| `plugin.html` | Migrations-Wizard (WP-Admin-Tool): Dashboard, Check & Connect, Plugins, Schema Setup, Select & Map, Preview, Migrate (Live-Progress), Post-Migration, Logs, Diagnostics, License, Token Generator (Etch-Seite), CSS → Etch, ACSS 3→4 Converter, plus Zustands-Screens (Migration failed, Export, No builder). |

`index.html` bettet `plugin.html` per `<iframe>` ein und steuert es über
`postMessage` (`efs-goto` / `efs-ready` / `efs-height`).

## Struktur

```
index.html, plugin.html
assets/
  css/
    tokens/
      fonts.css            @font-face (Clash Grotesk, self-hosted)
      ds-colors.css        Design-System-Palette (--efs-*, --accent, semantische Aliase)
      ds-typography.css    Typo-Scale (--text-*, --font-*)
      ds-spacing.css       Spacing/Radius/Elevation/Motion (--space-*, --radius-*)
      ds-base.css          Element-Reset
      acss-tokens.css      ACSS-konforme Tokens (--primary, --surface, --text-color …)
    vendor/automatic.css   echte ACSS v4 (Referenz, siehe „ACSS-Portierung")
    ds.css                 Design-System-Komponenten (.b2e-*)
    site.css               Marketing-Styles (.mkt-*, .co-*)  — BEM + native nesting
    plugin.css             Wizard-Styles (.efs-*)            — BEM + native nesting
  js/
    ds-components.js       vanilla DS-Komponenten (HTML-Builder, window.DS)
    data.site.js           Marketing-Daten (window.B2E_DATA)
    data.plugin.js         Wizard-Daten (window.EFS)
    site.js                Marketing-Interaktivität
    plugin.js              Wizard-SPA (State + render + Engines + Embed-Protokoll)
    vendor/lucide.min.js   Lucide-Icons (self-hosted UMD, v1.20.0)
  fonts/                   ClashGrotesk-Variable.woff2
  img/                     etch-icon.svg, bricks-icon.png, favicon.svg
_design_bundle/            originaler Claude-Design-Handoff (Referenz, kann entfernt werden)
```

Icons: **Lucide** (self-hosted, `assets/js/vendor/lucide.min.js`, 1,75px-Strich) —
keine externen CDN-Abhängigkeiten zur Laufzeit.

## CSS-Autoring

- **Strict BEM** (`block__element--modifier`).
- **Modernes natives CSS-Nesting** (`&:hover`, `& svg`, Kontext-Nesting) — kein
  SCSS-Konkatenieren. Genau so, wie die Regeln später in Etch nesten.
- Alle Werte über CSS-Custom-Properties (Tokens).

## ACSS-Portierung

Die Site-CSS ist 1:1 gegen die **Automatic.css (ACSS)**-Variablennamen autorisiert
(`--primary`, `--secondary`, `--text-color`, `--space-*`, `--text-*`, `--radius` …).

- **Standalone (dieses Repo):** `assets/css/tokens/acss-tokens.css` liefert diese
  Variablen mit Werten, die die ACSS-Konfiguration spiegeln → die Seite rendert
  ohne WordPress identisch.
- **Live auf Etch + ACSS:** die generierte `automatic.css` der Site liefert diese
  Variablen. Dann kann `acss-tokens.css` entfallen — `site.css`/`plugin.css` greifen
  direkt auf die echten ACSS-Tokens zu. Die echte `automatic.css` (v4.0.0-rc) liegt
  unter `assets/css/vendor/` als Referenz (sie enthält die Framework-**Regeln**; die
  Token-**Werte**/Palette generiert ACSS pro Site separat).

Marke: **Etch = `--primary` (Teal)** · **Bricks = `--secondary` (Gelb)**. Dunkles
Theme ist Default; `[data-theme="light"]` bzw. `.scheme--light` ist Opt-in.

## Lokal ausführen

Wegen der iframes über einen statischen Server öffnen (nicht per `file://`):

```bash
python -m http.server 8753
# dann http://localhost:8753/index.html
```
