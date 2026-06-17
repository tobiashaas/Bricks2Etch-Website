/* Bricks2Etch — Plugin redesign · real data grounded in the source plugin (efs admin app) */
window.EFS = {
  meta: {
    pluginVersion: '1.3.0',
    sourceUrl: 'acme-bricks.dev',
    targetUrl: 'acme-etch.dev',
    bricksVersion: '1.12.4',
    phpVersion: '8.2',
    wpVersion: '6.7',
  },

  // Dashboard tiles — clickable to open a breakdown modal
  tiles: [
    { num: 318, label: 'Posts & Pages', cat: 'posts', sub: 'across 4 content types' },
    { num: 42, label: 'Templates', cat: 'templates', sub: 'Bricks templates' },
    { num: 37, label: 'CF Fields', cat: 'fields', sub: 'in 4 field groups' },
  ],

  // Drill-down breakdowns shown when a dashboard tile is opened
  drill: {
    posts: {
      title: 'Posts & pages to migrate',
      lead: 'Every published post and page on the Bricks source, grouped by type. Each lands on the mapped Etch post type.',
      groups: [
        { label: 'Pages', type: 'page', count: 24, items: ['Home', 'About', 'Services', 'Contact', 'Pricing', 'Case studies', 'Privacy policy'] },
        { label: 'Posts', type: 'post', count: 186, items: ['Migrating Bricks to Etch', '2025 design trends', 'Why we switched builders', 'Performance deep-dive', 'Client spotlight: Nordlys'] },
        { label: 'Projects', type: 'project', count: 64, items: ['Rösslewald rebrand', 'Acme storefront', 'Studio Halden', 'Verde landing', 'Northwind app'] },
        { label: 'Team', type: 'team', count: 12, items: ['Tobias Haas', 'Lena Vogt', 'Marco Reiter', 'Sofia Brand'] },
        { label: 'Old Landing', type: 'page', count: 32, items: ['Black Friday 2024', 'Spring promo', 'Webinar signup'], excluded: true },
      ],
    },
    templates: {
      title: 'Bricks templates to migrate',
      lead: 'Header, footer, and content templates carry over before posts so structure is in place first.',
      groups: [
        { label: 'Headers & footers', type: 'section', count: 4, items: ['Main header', 'Transparent header', 'Footer', 'Mobile footer'] },
        { label: 'Single & archive', type: 'template', count: 18, items: ['Single Post', 'Single Project', 'Project archive', 'Team archive', 'Search results'] },
        { label: 'Loop & components', type: 'loop', count: 14, items: ['Project card', 'Team card', 'Post card', 'Testimonial', 'Logo strip'] },
        { label: 'Popups & misc', type: 'popup', count: 6, items: ['Newsletter popup', 'Cookie bar', '404 content'] },
      ],
    },
    fields: {
      title: 'Custom fields to migrate',
      lead: '37 fields across 4 groups (ACF + Meta Box). Field definitions are pushed in Schema Setup, values travel with each post.',
      groups: [
        { label: 'Project details', type: 'ACF', count: 8, items: ['Client', 'Year', 'Services', 'Gallery', 'Live URL', 'Outcome', 'Featured', 'Sort order'] },
        { label: 'Hero options', type: 'ACF', count: 5, items: ['Eyebrow', 'Headline', 'Background', 'CTA label', 'CTA link'] },
        { label: 'Team meta', type: 'Meta Box', count: 6, items: ['Role', 'Email', 'LinkedIn', 'Photo', 'Bio', 'Order'] },
        { label: 'Page settings', type: 'ACF', count: 15, items: ['Page theme', 'Hide header', 'Custom CSS class', 'SEO title', 'SEO description', 'OG image', 'Canonical'] },
        { label: 'SEO overrides', type: 'Meta Box', count: 3, items: ['Noindex', 'Schema type', 'Redirect'], excluded: true },
      ],
    },
  },


  // Dashboard system-readiness rows (status: ok | warn | low)
  system: [
    { status: 'ok',   label: 'Bricks Builder active',           detail: 'v1.12.4' },
    { status: 'ok',   label: 'Custom fields: ACF 6.3 + Meta Box', detail: '37 groups · 2 providers' },
    { status: 'ok',   label: 'LiteSpeed · php-fpm',              detail: 'Cloudways' },
    { status: 'warn', label: 'PHP limits — below recommended',   detail: 'mem=256M · exec=120 · post=64M · upload=64M · vars=1000', clickable: true },
    { status: 'ok',   label: 'Background scheduler',             detail: 'Healthy' },
    { status: 'ok',   label: 'PHP 8.2 · WP 6.7',                 detail: 'Compatible' },
  ],

  // PHP-limits remediation (recommended values)
  phpRecommended: 'memory_limit=512M · max_execution_time=300 · post_max_size=128M · upload_max_filesize=128M · max_input_vars=5000',

  // Advanced performance settings (numbers)
  perf: [
    { group: 'Timeouts (seconds)', fields: [
      { name: 'api_request_timeout', label: 'API request timeout', value: 45, hint: 'Per-request timeout for schema/post API calls' },
      { name: 'media_transfer_timeout', label: 'Media transfer timeout', value: 55, hint: 'Per-file timeout for media uploads' },
    ]},
    { group: 'Payload limits', fields: [
      { name: 'max_payload_mb', label: 'Max payload size (MB)', value: 48, hint: 'Requests larger than this are rejected before sending' },
      { name: 'acf_chunk_size', label: 'ACF chunk size', value: 20, hint: 'Field groups per request when pushing ACF config' },
    ]},
    { group: 'Media batch sizes', fields: [
      { name: 'media_batch_size', label: 'Media batch size', value: 2, hint: 'Files per outer loop iteration' },
      { name: 'media_parallel_sub_batch', label: 'Parallel sub-batch', value: 5, hint: 'Files sent in parallel per curl_multi call (max 10)' },
    ]},
  ],

  // Step 1 — connection checks
  checks: [
    { id: 'format', label: 'URL format valid' },
    { id: 'reach',  label: 'Etch reachable' },
    { id: 'token',  label: 'Token verified' },
    { id: 'plugin', label: 'Bricks2Etch active', extra: '1.3.0' },
    { id: 'php',    label: 'PHP limits' },
  ],

  // Step 2 — source plugins with target-state
  plugins: [
    { slug: 'bricks',        name: 'Bricks',                 version: '1.12.4', enabled: false, locked: true,  reason: 'Source builder — not migrated to Etch' },
    { slug: 'acf-pro',       name: 'Advanced Custom Fields PRO', version: '6.3.6', enabled: true,  target: 'absent' },
    { slug: 'meta-box',      name: 'Meta Box',               version: '5.9.4',  enabled: true,  target: 'inactive', targetVersion: '5.9.4' },
    { slug: 'automatic-css', name: 'Automatic.css',          version: '3.4.2',  enabled: true,  target: 'version_drift', targetVersion: '2.8.0' },
    { slug: 'ws-form',       name: 'WS Form PRO',            version: '1.9.220', enabled: true,  target: 'absent' },
    { slug: 'wordpress-seo', name: 'Yoast SEO',              version: '23.6',   enabled: true,  target: 'match', targetVersion: '23.6' },
  ],

  // Step 3 — schema groups to push
  schema: [
    { id: 'cpt', icon: 'database', label: 'Custom post types', items: ['Projects', 'Team members', 'Testimonials'], count: 3, enabled: true },
    { id: 'acf', icon: 'file-cog', label: 'ACF field groups', items: ['Project details', 'Hero options', 'Page settings'], count: 12, enabled: true },
    { id: 'mb',  icon: 'box',      label: 'Meta Box field groups', items: ['Team meta', 'SEO overrides'], count: 8, enabled: true },
  ],

  // Step 4 — content & templates
  postTypes: [
    { slug: 'page', label: 'Pages', count: 24, target: 'page', mapped: true },
    { slug: 'post', label: 'Posts', count: 186, target: 'post', mapped: true },
    { slug: 'project', label: 'Projects (CPT)', count: 64, target: 'project', mapped: true },
    { slug: 'team', label: 'Team (CPT)', count: 12, target: 'team', mapped: true },
    { slug: 'landing_old', label: 'Old Landing', count: 32, target: '', mapped: false },
  ],
  fonts: [
    { slug: 'clash', label: 'Clash Grotesk', files: 4 },
    { slug: 'inter', label: 'Inter', files: 2 },
  ],
  forms: [
    { slug: 'contact', engine: 'WS Form', label: 'Contact', fields: 9 },
    { slug: 'quote', engine: 'WS Form', label: 'Request a quote', fields: 14 },
    { slug: 'newsletter', engine: 'Fluent Forms', label: 'Newsletter', fields: 2 },
  ],
  // Step 4 — custom field groups (fields tab)
  cfGroups: [
    { id: 'project-details', provider: 'ACF', label: 'Project details', fields: 8, enabled: true },
    { id: 'hero-options', provider: 'ACF', label: 'Hero options', fields: 5, enabled: true },
    { id: 'team-meta', provider: 'Meta Box', label: 'Team meta', fields: 6, enabled: true },
    { id: 'seo-overrides', provider: 'Meta Box', label: 'SEO overrides', fields: 3, enabled: false },
  ],

  // Step 6 — migration phases (from PHASE_LABELS)
  phases: [
    { key: 'validation',   label: 'Validation',   detail: 'pre-flight checks' },
    { key: 'plugins',      label: 'Plugins',      detail: '5 pushed · activated' },
    { key: 'cpts',         label: 'Post types',   detail: '3 CPTs registered' },
    { key: 'acf',          label: 'ACF',          detail: '12 field groups' },
    { key: 'metabox',      label: 'MetaBox',      detail: '8 field groups' },
    { key: 'css',          label: 'CSS classes',  detail: '128 classes · ACSS 3→4' },
    { key: 'templates',    label: 'Templates',    detail: '42 templates' },
    { key: 'media',        label: 'Media',        detail: '1,204 files' },
    { key: 'posts',        label: 'Posts',        detail: '286 items' },
    { key: 'finalization', label: 'Finalization', detail: 'remaps & cleanup' },
  ],
  // scripted migration log
  runLog: [
    { t: '12:04:31', s: 'ok',   m: 'validation — connection + schema verified', phase: 0 },
    { t: '12:04:35', s: 'ok',   m: 'plugins — 4 activated, 1 already active', phase: 1 },
    { t: '12:04:39', s: 'ok',   m: 'post types — 3 CPTs registered on target', phase: 2 },
    { t: '12:04:44', s: 'ok',   m: 'acf — 12 field groups pushed', phase: 3 },
    { t: '12:04:48', s: 'ok',   m: 'metabox — 8 field groups pushed', phase: 4 },
    { t: '12:04:55', s: 'ok',   m: 'css — 128 classes normalised (ACSS v3 → v4)', phase: 5 },
    { t: '12:05:03', s: 'ok',   m: 'templates — 42 mapped', phase: 6 },
    { t: '12:05:14', s: 'warn', m: 'media — /wp-json 404, retrying via rest_route', phase: 7 },
    { t: '12:05:18', s: 'ok',   m: 'media — 1,204 files · 11 deduped by slug', phase: 7 },
    { t: '12:05:29', s: 'ok',   m: 'posts — 286 / 286 written', phase: 8 },
    { t: '12:05:31', s: 'done', m: 'finalization — review queued items on Etch', phase: 9 },
  ],

  // Logs screen
  logs: [
    { time: '12:05:31', level: 'info',    source: 'migration', component: 'finalization', phase: 'finalization', code: 'mig.done', message: 'Migration completed — 1 item queued for review' },
    { time: '12:05:18', level: 'warning', source: 'migration', component: 'media', phase: 'media', code: 'target.http.404', message: 'GET /wp-json returned 404 — retried via rest_route' },
    { time: '12:05:03', level: 'info',    source: 'migration', component: 'templates', phase: 'templates', code: 'tpl.mapped', message: '42 Bricks templates mapped to Etch' },
    { time: '12:04:55', level: 'info',    source: 'migration', component: 'css', phase: 'css', code: 'acss.normalise', message: 'ACSS v3 values normalised to v4 scale' },
    { time: '12:04:35', level: 'info',    source: 'migration', component: 'plugins', phase: 'plugins', code: 'plugin.activate', message: 'Automatic.css updated v2.8.0 → v3.4.2 on target' },
    { time: '12:03:02', level: 'info',    source: 'security',  component: 'pairing', phase: '', code: 'pair.jwt.issue', message: 'JWT pairing token issued · exp 600s' },
    { time: '12:02:48', level: 'warning', source: 'security',  component: 'ratelimit', phase: '', code: 'rate.soft', message: 'Soft rate limit hit on /efs/verify — backing off' },
  ],

  // License page (Bricks2Etch → License)
  license: {
    status: 'active',          // 'active' | 'inactive'
    plan: 'Bricks2Etch LTD',
    key: 'b2e_3f9c0a14d2e8b71c',
    sites: 'Unlimited production sites',
    activatedOn: '14 Mar 2026',
    nextRenewal: 'Lifetime — no renewal',
    includes: [
      'Pay once — no subscription',
      'Unlimited production sites',
      'All future updates included',
      'Priority support & support bundles',
    ],
  },

  // CSS Converter (separate tool: ACSS 3 → ACSS 4)
  acss: {
    acssVersion: '4.0.1',
    bricksVersion: '1.12.4',
    postsTotal: 318,
    converted: 264,
    flagged: 7,
    classesUpdated: 128,
    classConversions: 96,
    classFlagged: 3,
    steps: [
      { id: 'step1', label: 'ACSS settings', detail: 'options → v4 schema' },
      { id: 'step2', label: 'Bricks elements', detail: 'post meta CSS tokens' },
      { id: 'step3', label: 'Global classes', detail: 'bricks_global_classes' },
    ],
    // Items flagged for manual review (shown in the consistent popup)
    flaggedItems: [
      { kind: 'post', ref: 'Post #12 · Home', path: 'settings._background', before: 'var(--blue)', after: '⚑ standalone channel var', reason: 'Standalone ACSS3 channel variable — no safe v4 equivalent without context.' },
      { kind: 'post', ref: 'Post #48 · Services', path: '_padding', before: 'var(--space-m-clamp)', after: '⚑ custom clamp()', reason: 'Custom clamp() expression — review the fluid scale manually.' },
      { kind: 'post', ref: 'Post #91 · Pricing', path: 'settings._color', before: 'var(--text-ultra-dark)', after: '⚑ renamed token', reason: 'Token renamed in v4 but used in a shorthand — verify intended shade.' },
      { kind: 'post', ref: 'Post #134 · Case studies', path: '_typography', before: 'var(--h2-clamp)', after: '⚑ heading scale', reason: 'Heading scale moved to the v4 type system — confirm mapping.' },
      { kind: 'class', ref: '.card__title', path: 'typography.font-size', before: 'var(--text-l)', after: '⚑ ambiguous size', reason: 'Legacy size token maps to two v4 values depending on context.' },
      { kind: 'class', ref: '.section--hero', path: 'background', before: 'var(--primary-hover)', after: '⚑ state token', reason: 'State token deprecated in v4 — pick an explicit shade.' },
      { kind: 'class', ref: '.btn--ghost', path: 'border-color', before: 'var(--neutral-channel)', after: '⚑ channel var', reason: 'Channel variable — set the resolved colour manually.' },
    ],
  },

  // Failure-state logs (Migrate error card)
  failLogs: [
    { level: 'error',   ts: '12:05:18', tag: 'media', message: 'Target returned HTTP 500 on /efs/media — batch aborted' },
    { level: 'warning', ts: '12:05:14', tag: 'media', message: 'rest_route retry exhausted (3/3) for /wp-json' },
    { level: 'info',    ts: '12:04:58', tag: 'posts', message: '286 / 286 posts written before failure' },
    { level: 'info',    ts: '12:04:41', tag: 'templates', message: 'templates — 42 mapped' },
  ],

  // Diagnostics snapshot (read-only support view)
  diagnostics: {
    collectedAt: '2026-03-14 11:06:31',
    plugin: { inSync: true, rows: [
      { k: 'Plugin version', v: '1.3.0' },
      { k: 'Plugin file', v: 'etch-fusion-suite/etch-fusion-suite.php' },
      { k: 'File SHA-256', v: 'a1b2c3d4e5f6a7b8…' },
      { k: 'DB schema (expected)', v: '1.3.0' },
      { k: 'DB schema (installed)', v: '1.3.0' },
    ]},
    server: { warn: false, rows: [
      { k: 'WordPress', v: '6.7' },
      { k: 'PHP version', v: '8.2.18' },
      { k: 'PHP SAPI', v: 'fpm-fcgi' },
      { k: 'max_execution_time', v: '120 s' },
      { k: 'memory_limit', v: '256M' },
      { k: 'cURL', v: '8.4.0' },
      { k: 'WP-Cron disabled', v: 'no' },
      { k: 'DB prefix', v: 'wp_' },
      { k: 'Server time (UTC)', v: '2026-03-14 11:06:31' },
      { k: 'PHP↔MySQL drift', v: '0 s', hint: '(in sync)' },
    ]},
    budgets: [
      { k: 'Safety ratio', v: '0.8' },
      { k: 'Batches per job', v: '4' },
      { k: 'Default watchdog', v: '300 s' },
      { k: 'Execution budget', v: '96 s', hint: '0.8 × max_execution_time' },
      { k: 'Effective per-job budget', v: '96 s', hint: 'min of above' },
    ],
    scheduler: { available: true, hooks: [
      { hook: 'efs_run_migration_step', pending: 1, inProgress: 0, completed: 284, failed: 0, next: '12:06:45', last: '12:06:31' },
      { hook: 'efs_media_batch', pending: 0, inProgress: 1, completed: 62, failed: 1, next: '—', last: '12:06:29' },
      { hook: 'efs_plugin_install', pending: 0, inProgress: 0, completed: 5, failed: 0, next: '—', last: '12:04:35' },
    ]},
    migration: { status: 'running', rows: [
      { k: 'Migration UID', v: 'mig_3f9c0a14d2e8' },
      { k: 'Status', v: 'running' },
      { k: 'Phase', v: 'media' },
      { k: 'Progress', v: '286 / 318  (90%)' },
      { k: 'Errors', v: '0' },
      { k: 'Lock UUID', v: 'b71c-9f2a-44d1' },
      { k: 'Locked at', v: '12:04:31', hint: '120 s ago' },
      { k: 'Last heartbeat', v: '12:06:31', hint: '2 s ago' },
      { k: 'Created', v: '12:04:30' },
    ], logs: [
      { time: '12:06:31', level: 'info',    phase: 'media', cat: 'transfer', message: 'media batch 12/13 written' },
      { time: '12:06:29', level: 'warning', phase: 'media', cat: 'http', message: '/wp-json 404 — retried via rest_route' },
      { time: '12:05:29', level: 'info',    phase: 'posts', cat: 'write', message: '286 / 286 posts written' },
    ]},
  },
};
