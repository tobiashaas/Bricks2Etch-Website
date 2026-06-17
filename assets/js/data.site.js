/* Bricks2Etch prototype — shared data (plain JS, exposed on window) */
window.B2E_DATA = {
  // content groups that can be migrated
  GROUPS: [
    { key: 'styles',    icon: 'palette',          label: 'Global styles',                count: '128 classes', meta: 'ACSS v3 → v4' },
    { key: 'templates', icon: 'layout-template',  label: 'Templates',                    count: '42',          meta: 'run before posts' },
    { key: 'posts',     icon: 'file-text',        label: 'Posts & pages',                count: '318',         meta: 'batched' },
    { key: 'media',     icon: 'image',            label: 'Media library',                count: '1,204 files', meta: 'slug dedupe' },
    { key: 'fonts',     icon: 'type',             label: 'Custom fonts',                 count: '6',           meta: 'self-hosted' },
    { key: 'data',      icon: 'database',         label: 'Dynamic data (ACF, Meta Box)', count: '37 fields',   meta: 'remapped' },
  ],
  // mapping preview rows
  ROWS: [
    { icon: 'file-text',       source: 'Home',            type: 'page',     target: 'Home',            status: 'mapped' },
    { icon: 'layout-template', source: 'Single Post',     type: 'template', target: 'Single Post',     status: 'mapped' },
    { icon: 'palette',         source: 'Header / Footer', type: 'template', target: 'Header / Footer', status: 'mapped' },
    { icon: 'image',           source: 'Hero Slider',     type: 'frames',   target: '—',               status: 'review' },
    { icon: 'file-text',       source: 'Old Landing 2024',type: 'page',     target: '—',               status: 'excluded' },
  ],
  // run phases (the live migration)
  PHASES: [
    { key: 'pair',      label: 'Site pairing',  detail: 'JWT · 600s' },
    { key: 'styles',    label: 'Global styles', detail: '128 classes · ACSS v3 → v4' },
    { key: 'templates', label: 'Templates',     detail: '42 templates' },
    { key: 'posts',     label: 'Posts & pages', detail: '318 items' },
    { key: 'media',     label: 'Media',         detail: '1,204 files' },
    { key: 'data',      label: 'Dynamic data',  detail: '37 fields' },
  ],
  // scripted log output
  SCRIPT: [
    { t: '12:04:31', s: 'ok',   m: 'pair established — jwt exp 600s', phase: 0 },
    { t: '12:04:33', s: 'ok',   m: 'global styles — 128 classes normalised (ACSS v3 → v4)', phase: 1 },
    { t: '12:04:41', s: 'ok',   m: 'templates — phase 1/4 · 42 mapped', phase: 2 },
    { t: '12:04:47', s: 'run',  m: 'posts — phase 2/4 · batching 318 items', phase: 3 },
    { t: '12:04:58', s: 'ok',   m: 'posts — 318 / 318 written', phase: 3 },
    { t: '12:05:09', s: 'warn', m: 'media — /wp-json 404, retrying via rest_route', phase: 4 },
    { t: '12:05:12', s: 'ok',   m: 'media — 1,204 files · 11 deduped by slug', phase: 4 },
    { t: '12:05:18', s: 'ok',   m: 'dynamic data — 37 fields remapped (ACF, Meta Box)', phase: 5 },
    { t: '12:05:19', s: 'done', m: 'migration complete — review queued items on Etch', phase: 6 },
  ],
  FEATURES: [
    { icon: 'wand-sparkles',       title: 'Guided migration wizard', desc: 'Connect your Bricks source and Etch target, map posts and templates, set options, and run — without rebuilding from scratch.' },
    { icon: 'sliders-horizontal',  title: 'Fine-grained control',    desc: 'Per-post targets, per-template toggles, exclusions for meta and posts — so only what you intend crosses over.' },
    { icon: 'shield-check',        title: 'Secure site pairing',     desc: 'Time-limited, JWT-based pairing between two WordPress installs — designed for staging, production, and agency workflows.' },
    { icon: 'database',            title: 'Dynamic data & fields',   desc: 'ACF, Meta Box, and JetEngine-style flows and attachment-loop context are handled with sensible remaps and exclusions.' },
    { icon: 'images',              title: 'Reliable media',          desc: 'Batched uploads with automatic rest_route retry when /wp-json/ returns 404, plus slug-based dedupe.' },
    { icon: 'rotate-cw',           title: 'Idempotent & re-runnable',desc: 'Safer retries on large sites. Progress and logging show exactly what ran and what is left.' },
  ],
  FAQS: [
    { q: 'What do I need technically to run a migration?', a: 'Two separate WordPress installs: a Bricks source site and an Etch target site, each meeting the WordPress and PHP requirements. Install Bricks2Etch on both. Pairing uses the target URL and migration key from the Etch target site.' },
    { q: 'Can I install Etch on top of my existing live Bricks site?', a: 'No — for a planned switch you typically set up Etch on a separate staging or target site, migrate there, then go live after quality checks. Your Bricks source stays untouched until you are ready, and risk stays lower.' },
    { q: 'Do I need an Etch license?', a: 'Yes. Etch runs on the target site. Without Etch on the target there is no meaningful migration to Etch. Licenses and details at etchwp.com.' },
    { q: 'Will everything migrate perfectly 1:1?', a: 'No — no migration can guarantee 100% perfection. Bricks2Etch reliably moves a large share of structure, styles, content, media, and field data. Real sites can still need edge-case follow-up and QA — that is normal.' },
    { q: 'What about sliders, tabs, accordions, Frames, or add-ons?', a: 'Interactive specialty elements often do not land as fully finished Etch-native widgets. Plan a little follow-up — many building blocks are quick to add from patterns.etchwp.com, then tune styling to match your brand.' },
    { q: 'What about Automatic.css (ACSS)?', a: 'ACSS v3 and v4 both migrate cleanly into Etch. Bricks2Etch normalises legacy ACSS 3 values and maps them to what ACSS 4 expects, so your CSS lines up with the current scale and tokens.' },
  ],
};
