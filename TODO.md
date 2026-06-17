# Bricks2Etch — TODOs & Entscheidungen

Stand: 2026-06-18. Konventionen siehe `CLAUDE.md`.

## Entscheidungen (getroffen)
- **Plugin-CSS Tokenisierung:** DS-Spacing-Skala **erweitern + 1:1 tokenisieren** (keine Werte aufs Raster schnappen → kein Verschieben des Feintunings).
- **Plugin-Fonts:** auf die **`--text-*`**-Skala mappen, fehlende Zwischengrößen als Token ergänzen.
- **Plugin bleibt auf DS-Tokens** (`--efs-*`/`--space-N`/`--text-*`) — **keine ACSS-Migration**, weil wp-admin kein ACSS lädt. Der „ACSS-Bridge"-Header nutzt ACSS nur, wenn vorhanden (Standalone/Embed), sonst DS-Fallback.
- **Marketing-Architektur:** links = Default (`--center` ist die Ausnahme) · Grids self-collapse via `auto-fit minmax` · Zeilenlänge auf `<p>`/`<hx>` (nicht Container-`max-width`) · Section/Container über `data-etch-element` + ACSS-Padding (provisorisch in `etch-scaffold.css`).

## Offen — als Nächstes

### plugin.css (1671 Z.) — NICHT begonnen
- [ ] DS-Spacing-Skala in `tokens/ds-spacing.css` um die genutzten Off-Grid-Stufen erweitern (6, 7, 9, 10, 11, 13, 14, 18, 22, 26 … als Tokens).
- [ ] Alle **183** Spacing-px (gap/padding/margin) 1:1 durch Tokens ersetzen (keine Wertverschiebung).
- [ ] Alle **53** Font-px → `--text-*` (Plugin-Scale auf `.efs-app`); fehlende Größen (10.5 / 11 / 14.5px) als Token ergänzen.
- [ ] ~5 `margin-top` (1–7px, optisch) prüfen — meist belassen.
- [ ] A11y/Kontrast der dunklen Admin-UI prüfen (oklch→sRGB rechnen).
- Bereits gut: durchgehend `gap`-basiert, **0** `-trans-*`-Tokens.

### ds.css — NICHT begonnen
- [ ] Gleicher Spacing/Font-Token-Pass für die `.b2e-*`-Komponenten.
- [ ] `ds.css` ist flach geschrieben (kein natives Nesting) — optional an den Nesting-Stil der anderen Dateien angleichen.

### site.css (Marketing) — optional offen
- [ ] 5 asymmetrische Grids (`hero`/`benefits`/`how`/`pricing`/`footer-inner`) sind noch mit Media Query (bewusste Spaltenverhältnisse). Optional media-query-frei via Flexbox `flex-wrap` + asymmetrischem `flex-grow` (Verhältnis bleibt erhalten).
- [ ] Hero ggf. mehr Section-Padding via Section-Size-Klasse (`--section-space-l/xl`) statt ACSS-Default — auf Wunsch.

## Aktion für dich (ACSS-Dashboard)
- [ ] **`--content-width` = 1136px (71rem)** setzen (damit Standalone = Live).
- Bereits erledigt/bestätigt: Farben inkl. Komma-Fix + `primary-light`-Chroma; `--gutter` 20→32px; `--section-padding-block` = `--section-space-m`.

## Done (dieser Durchgang)
- Token-Fundament ACSS-nativ (`tokens/acss-tokens.css`) + 1:1-Sync mit Live: Farben (7 Shades, OKLCH, auto-invertiert für Dark), fluide Type-/Spacing-Skala, Grid-Variablen, Layout.
- `vendor/automatic.css` → rc-3. `CLAUDE.md` mit verbindlichen ACSS-Regeln. Memory aktualisiert.
- `site.css`: Footer-Kontrast (AA), `-trans-*` → `color-mix` (projektweit entfernt), Hardcode-Farben raus, Spacing → Tokens + `gap`, Grid-Gap-Variablen, `minmax`-Grids (features/faq), links-Default + `--center`, Zeilenlänge auf `<p>`/`<hx>`, Etch `data-etch-element` + `etch-scaffold.css`, Section/Gutter-Padding über ACSS, `.mkt-container`-Klasse entfernt.

## Dev-Vorschau
`python .dev-server.py` → http://127.0.0.1:8765/ (No-Cache, `.dev-server.py` ist gitignored).
