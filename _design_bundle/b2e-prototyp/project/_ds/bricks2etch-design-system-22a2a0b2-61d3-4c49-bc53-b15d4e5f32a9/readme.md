# Bricks2Etch — Design System

> The design system for **Bricks2Etch**, the first and only WordPress plugin that
> migrates **Bricks Builder** sites into **Etch**, the next-era WordPress builder.
> Tagline: *From Bricks to Etch — without rebuilding from scratch.*

This repository is the single source of truth for Bricks2Etch's visual language:
tokens, typography, foundations, reusable React components, and full-screen UI kits
for both the **marketing website** and the **WordPress admin migration wizard**.

---

## 1. Product context

**What it is.** Bricks2Etch is a WordPress plugin installed on two paired WordPress
installs — a **Bricks source** site and an **Etch target** site. It carries structure
and work across the builder boundary through a **guided migration wizard**, instead of
forcing a manual rebuild on the Etch side.

**What it migrates.** Global styles (incl. Automatic.css / ACSS v3→v4 normalisation),
templates, posts, media & attachments, custom fonts, components, and **dynamic data /
fields** (ACF, Meta Box, JetEngine-style flows, attachment-loop context) — with
per-post targets, per-template toggles, and meta/post exclusions for fine-grained control.

**How it's engineered (the proof points that shape the tone).**
- **Secure site pairing** — time-limited, JWT-based pairing between two WP installs (staging / production / agency).
- **Reliable media** — batched uploads with automatic `rest_route` retry when `/wp-json/` returns 404; slug-based dedupe.
- **Predictable structure** — template phase before posts, CSS hygiene, safeguards for PHP limits.
- **Idempotent / re-runnable** — safer retries on large sites; progress & logging show what ran and what's left.
- **Built for long runs** — an admin UI designed for migrations that take real time.

**Honest expectations.** The brand is candid: no migration is a perfect 1:1 guarantee.
Interactive specialty elements (sliders, tabs, accordions, Frames, add-ons) may need
follow-up; always plan QA on the Etch site before go-live. This honesty is a core brand value.

**Commercial.** One product, no tiers: **Bricks2Etch LTD — €99, pay once, unlimited
production sites.** Secure checkout via SureCart, payments via Mollie. Requires an Etch
license on the target ([etchwp.com](https://etchwp.com)).

**Audience.** WordPress professionals — freelancers and agencies — who are technical,
precise, and time-pressured. The design language is therefore a **clean developer tool**:
exact, legible, trustworthy, unflashy.

---

## 2. Sources

These are the materials this system was derived from. Store them even if you can't open them now.

| Source | Location | Status |
|---|---|---|
| **Product repo (source of truth)** | `github.com/tobiashaas/Bricks2Etch` (private, branch `main`) | ✅ Read — real tokens, CSS, fonts & icons |
| ↳ Design tokens | `assets/css/efs-tokens.css` | ✅ Mirrored verbatim into `tokens/colors.css` (`--efs-*`) |
| ↳ Component / base CSS | `assets/css/efs-{base,components}.css`, `admin/*.css` | ✅ Source for the dark admin look |
| ↳ Typeface | `assets/fonts/ClashGrotesk-Variable.woff2` | ✅ Imported & self-hosted |
| ↳ Brand marks | `assets/images/etch-icon.svg`, `bricks-icon.png` | ✅ Imported |
| Live marketing site | https://bricks2etch.com/ | ✅ Read — copy + landing structure |
| Etch (target product) | https://etchwp.com | Reference |
| Bricks (source product) | https://bricksbuilder.io | Reference |

The plugin's internal name is **Etch Fusion Suite** (`efs`, `toplevel_page_etch-fusion-suite`);
its admin tokens are the `--efs-*` namespace. This design system mirrors them so it == production.

---

## 3. Content fundamentals (voice & copy)

**Vibe.** Confident, plain-spoken, technically credible, and refreshingly honest. It reads
like a senior WordPress developer talking to a peer — never marketing fluff, never hype.

**Person & address.** Second person, direct: *"you"* and *"your site."* The product refers
to itself by name ("Bricks2Etch carries…") or as "we" in support/FAQ contexts. Imperative
verbs drive CTAs and wizard steps: *"Connect your Bricks source," "map posts and templates,
set options, and run."*

**Casing.** Sentence case everywhere — headings, buttons, labels. No Title Case, no ALL CAPS
except small tracked eyebrow labels ("Features", "Benefits", "Pricing", "FAQ").

**Sentence shape.** Short declarative sentences. Em dashes and the construction "X — without
Y" carry the core promise (*"From Bricks to Etch — without rebuilding from scratch."*).
Comma-lists of concrete nouns establish scope (*"global styles, templates, posts, media,
custom fonts, and dynamic data"*). Bold is used inside sentences to spotlight the key claim.

**Honesty as a feature.** Copy actively manages expectations: *"Honest expectations,"* *"not a
guarantee of a perfect site on the first pass,"* *"Always plan time for QA."* Never overpromise.

**Technical specificity is the proof.** Real engineering nouns build trust — *"JWT-based
pairing," "automatic rest_route retry when /wp-json/ returns 404," "slug-based dedupe,"
"idempotent / re-runnable workflows," "ACSS 3 → 4 normalisation."* Use exact terms.

**No emoji.** None on the site; do not introduce them. Iconography carries visual meaning instead.

**Examples to emulate**
- Hero: "From Bricks to Etch — without rebuilding from scratch."
- Sub: "Bring a Bricks site into Etch's next-era workflow."
- Feature: "Per-post targets, per-template toggles, exclusions for meta and posts — so only what you intend crosses over."
- Pricing: "Migrate Bricks to Etch — pay once, use unlimited."
- FAQ answers open with a blunt "Yes." / "No —" then explain.

**Avoid.** Hype words ("revolutionary", "effortless", "magic"), exclamation marks, emoji,
vague benefit-speak, Title Case headings.

---

## 4. Visual foundations

> These mirror the real product (`efs-tokens.css`). Canonical tokens are exposed under the
> `--efs-*` namespace exactly as in production; a semantic alias layer (`--accent`,
> `--surface-card`, `--text-*`, …) sits on top with **light** (marketing) and **dark** (admin) themes.

**Concept — the migration arc.** Everything keys off *source → target*. **Bricks = yellow**
(`--source`, the origin — from the real `bricks-icon.png`), **Etch = teal** (`--accent` /
`--efs-primary` `#69E7E0`, oklch 0.9 0.12 185 — the primary / target). To show movement across
the boundary, go yellow → teal, left → right, with a chevron/arrow.

**Color.** **Etch teal is the single primary accent** — fills (buttons, active tabs, progress,
the active plugin menu) use bright teal with **black text** (`--accent-fg`), exactly like the
product's `.btn--primary`. On light surfaces, teal text/links use the deeper `--accent-ink`
(bright teal lacks contrast on white). **Bricks yellow** appears only to denote the source side.
Neutrals are **cool charcoal** (`--efs-base*`, hue 286) and pure grayscale (`--efs-neutral*`).
Status: success green, warning amber, danger red, info blue — all from `--efs-*`. **No decorative
gradients** except the intentional yellow→teal migration arc (`ProgressBar tone="arc"`, the
pricing-card top rule).

**Theme — this is a dark product, and dark is the DEFAULT.** Every surface renders on the
**cool charcoal canvas** (`--efs-base-ultra-dark`) with teal accents out of the box — the admin
app, the marketing recreation, and the specimen cards. A light scope (`[data-theme="light"]`)
is provided as an **opt-in** for any genuinely light surface, but the brand is dark first.

**Typography.** **One variable family — Clash Grotesk** (Fontshare, OFL, weights 200–700) does
everything, matching `--efs-font`. Light weights read well: page titles ~300, card titles 600,
body 14px/400. **Mono = system stack** (`--efs-font-mono`) for logs, keys, paths, counters.
Tracking stays minimal (Clash is already geometric); eyebrow labels are uppercase at `--tracking-caps`.

**Spacing & layout.** Product spacing scale `--efs-space-*` (4/8/12/16/24/32/48). The admin app
is **boxed and centered** (`max-width: 960px`, `padding: 40px`, `gap: 32px`) on the dark canvas —
not a full-bleed dashboard. Marketing content maxes ~1200px.

**Corners.** The product unifies on **`--efs-radius: 8px`** — buttons, inputs, cards, tabs,
badges all use 8px (badges/pills excepted). Avoid mixing many radii.

**Borders.** Hairline `1px` borders do the structural work — on dark, `color-mix(white 15%)`
(`--border-default`); on light, a cool gray. This is a bordered, drawn system.

**Elevation.** On dark, cards are flat (border only) or carry a deep shadow
(`0 20px 55px rgba(0,0,0,.5)` for the migration progress card). On light marketing, subtle
cool shadows xs→xl. Avoid glows.

**Motion.** Restrained, 120–300ms, `--ease-out`. The product uses a slow **progress shine**
sweep on the fill, a pulsing running-status dot, and a spinner — no bounce. Log lines append.
Respect `prefers-reduced-motion`.

**Interaction states.**
- *Hover*: teal fills → `--accent-hover` (`--efs-primary-hover`); neutral surfaces → `--bg-subtle`.
- *Active/press*: deeper teal, optional 1px translateY, no scale-bounce.
- *Focus*: 3px teal focus ring (`--focus-ring`), never removed.
- *Disabled*: ~45% opacity + `not-allowed`.
- *Active tab / plugin menu*: **solid teal background + black text** (the product signature).

**Imagery.** UI screenshots of the dark wizard; the marketing site adds calm, neutral product
photography. Prefer real admin screenshots over abstract art. No illustration-heavy scenes.

**Cards.** On dark: `--surface-card` (`--efs-base-dark`), 1px border, `--efs-radius`, 32px pad,
header with bottom hairline. On light: white surface + cool border + small shadow.

---

## 5. Iconography

See the **ICONOGRAPHY** section in [`assets/README.md`](assets/README.md). In short:

- The product draws status marks in **CSS / inline SVG** (e.g. CSS checkmark for completed steps,
  SVG-mask lock for disabled tabs) — not an icon font.
- For design artifacts this system standardises on **Lucide** (CDN), 1.75px stroke,
  `currentColor`, 16–24px — a closest-match substitution. Flag if a defined set exists.
- **Brand marks** are the real `etch-icon.svg` (teal "E" on `#1D1D1B`) and `bricks-icon.png`
  (yellow "b"). Use the Etch mark as the app glyph; the Bricks mark only for the source side.
- **No emoji.** No unicode-glyph icons. SVG only.

---

## 6. Index / manifest

```
styles.css                ← global entry (import-only); consumers link THIS
tokens/
  fonts.css               ← @font-face (self-hosted Clash Grotesk woff2)
  colors.css              ← --efs-* palette (verbatim) + semantic aliases + dark theme
  typography.css          ← Clash Grotesk family, scale, weights
  spacing.css             ← --efs-space-*, radii (8px), borders, elevation, motion
  base.css                ← element reset
assets/
  fonts/                  ← ClashGrotesk-Variable.woff2
  images/                 ← etch-icon.svg, bricks-icon.png (real brand marks)
  README.md               ← iconography + asset notes
guidelines/               ← foundation specimen cards (Design System tab)
components/core/          ← reusable React primitives (Button, Input, Card, Badge, …)
ui_kits/marketing/       ← marketing website recreation
ui_kits/wizard/           ← WordPress admin migration wizard recreation
templates/landing/        ← starting-point scaffold for consuming projects
SKILL.md                  ← Agent-Skills entry point
```

- **Namespace** for `@dsCard` HTML: `window.Bricks2EtchDesignSystem_22a2a0`.
- **Components:** `core/` (Button, IconButton, Badge, Card), `forms/` (Input, Select, Checkbox, Switch), `feedback/` (Callout, ProgressBar), `migration/` (StepRail, PairBadge, MappingRow).
- **UI kits:** `ui_kits/marketing/`, `ui_kits/wizard/`.
- **Templates:** `templates/landing/` (Marketing landing scaffold).

*Compiler-generated (do not edit): `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.*
