/* ============================================================
   Bricks2Etch — Plugin wizard (vanilla SPA)
   A faithful port of the design-system plugin prototype.
   - State lives in `S` + the engine closures (module scope).
   - render() rebuilds #app from state; events are delegated.
   - Text inputs update state on `input` WITHOUT re-render so the
     caret never jumps; their live value is read on submit.
   - Supports the embed protocol (efs-ready / efs-goto / efs-height)
     so the marketing site can drive it inside an <iframe>.
   ============================================================ */
(function () {
  'use strict';

  var D = window.EFS;
  var I = DS.icon;
  var esc = DS.esc;
  var ROOT = document.getElementById('app');
  var embedded = window.parent !== window;

  var WIZARD_ORDER = ['connect', 'plugins', 'schema', 'select', 'preview', 'migrate'];
  var SCREEN_TO_STEP = { connect: 'connection', plugins: 'plugins', schema: 'schema', select: 'select', preview: 'preview' };
  var BRICKS_NAV = [
    { screen: 'dashboard', label: 'Dashboard', icon: 'gauge' },
    { screen: 'connect', label: 'Check & Connect', icon: 'link', num: '1' },
    { screen: 'plugins', label: 'Plugins', icon: 'plug', num: '2' },
    { screen: 'schema', label: 'Schema Setup', icon: 'database', num: '3' },
    { screen: 'select', label: 'Select & Map', icon: 'list-checks', num: '4' },
    { screen: 'preview', label: 'Preview', icon: 'eye', num: '5' },
    { screen: 'migrate', label: 'Migrate', icon: 'play', num: '6' },
    { screen: 'post', label: 'Post-Migration', icon: 'flag' },
    { screen: 'logs', label: 'Logs', icon: 'scroll-text' },
    { screen: 'diagnostics', label: 'Diagnostics', icon: 'stethoscope' },
    { screen: 'license', label: 'License', icon: 'badge-check' },
  ];
  var TOOLS_NAV = [
    { screen: 'cssetch', label: 'CSS → Etch', icon: 'file-code' },
    { screen: 'converter', label: 'ACSS 3 → 4 Converter', icon: 'wand-sparkles' },
  ];
  var STATES_NAV = [
    { screen: 'migfail', label: 'Migration failed', icon: 'circle-x' },
    { screen: 'migexport', label: 'Export (ZIP)', icon: 'file-archive' },
    { screen: 'nobuilder', label: 'No builder active', icon: 'plug-zap' },
  ];

  /* ---------------- state ---------------- */
  var S = {
    side: 'bricks',
    screen: 'dashboard',
    config: {
      exportMode: 'live',
      selectedPlugins: new Set(D.plugins.filter(function (p) { return !p.locked && p.target !== 'match'; }).map(function (p) { return p.slug; })),
      schema: { cpt: true, acf: true, mb: true },
      types: { page: true, post: true, project: true, team: true, landing_old: false },
      includeIndex: true, mediaScope: 'used_only', restrictCss: true,
      includeFonts: true, includeForms: true, includeAcss: true,
      cf: { 'project-details': true, 'hero-options': true, 'team-meta': true, 'seo-overrides': false },
      sessionSteps: { connection: null, plugins: null, schema: null, select: null, preview: null },
    },
    // transient UI
    drill: null, drillQuery: '', flaggedOpen: false, flaggedQuery: '',
    connectUrl: 'https://acme-etch.dev/#_efs_pair=3f9c0a14',
    tokenTab: 'pair', tokenGenerated: false, recv: -1,
    selectTab: 'content',
    logSrc: 'migration', logQuick: 'all',
    licenseActive: D.license.status === 'active', licenseKey: D.license.key, licenseBusy: false,
    cssText: null, cssOverwrite: false, cssPreview: null, cssNotice: null, cssBusy: '',
    disc: {}, copied: {},
    _entered: null,
  };

  function setConfig(patch) { Object.assign(S.config, patch); }
  function markDone(stepKey, status) { if (stepKey) S.config.sessionSteps[stepKey] = status || 'done'; }
  function navigate(scr) { S.screen = scr; render(); }
  function setSide(side) { S.side = side; render(); }
  function goNext(stepKey, toScreen, status) { markDone(stepKey, status); S.screen = toScreen; render(); }

  /* ---------------- engines ---------------- */
  var RUN_SPEED = 480;
  var PHASE_N = D.phases.length;

  var run = (function () {
    var st = { status: 'idle', phase: -1, lines: [] }, timer = null;
    function pct() { return st.status === 'done' ? 100 : st.phase < 0 ? 0 : Math.min(100, Math.round((st.phase / PHASE_N) * 100)); }
    function reset() { if (timer) clearTimeout(timer); st.status = 'idle'; st.phase = -1; st.lines = []; }
    function start() {
      if (timer) clearTimeout(timer);
      st.status = 'running'; st.lines = []; st.phase = 0;
      var i = 0;
      (function tick() {
        if (i >= D.runLog.length) { st.status = 'done'; st.phase = PHASE_N; render(); maybeAdvance(); return; }
        var e = D.runLog[i]; st.lines = st.lines.concat([e]); st.phase = e.phase; i += 1; render();
        timer = setTimeout(tick, RUN_SPEED);
      })();
      render();
    }
    function maybeAdvance() {
      if (!embedded && st.status === 'done') { setTimeout(function () { if (S.screen === 'migrate') navigate('post'); }, 1300); }
    }
    return { get status() { return st.status; }, get phase() { return st.phase; }, get lines() { return st.lines; }, pct: pct, start: start, reset: reset };
  })();

  var conn = (function () {
    var SEQ = ['format', 'reach', 'token', 'plugin', 'php'];
    var st = { state: {}, phase: 'idle' }, timer = null;
    function reset() { if (timer) clearTimeout(timer); st.state = {}; st.phase = 'idle'; }
    function start() {
      if (timer) clearTimeout(timer);
      st.phase = 'checking'; st.state = {}; SEQ.forEach(function (id) { st.state[id] = 'pending'; });
      var i = 0; render();
      timer = setTimeout(function tick() {
        st.state[SEQ[i]] = 'pass'; i += 1; render();
        if (i >= SEQ.length) { st.phase = 'done'; render(); return; }
        timer = setTimeout(tick, 520);
      }, 450);
    }
    return { get state() { return st.state; }, get phase() { return st.phase; }, start: start, reset: reset };
  })();

  var push = (function () {
    var st = { rowState: {}, phase: 'idle' }, timer = null;
    function finalFor(slug) {
      var p = D.plugins.find(function (x) { return x.slug === slug; });
      if (p && p.target === 'match') return { tone: 'ok', msg: 'Already active' };
      if (p && p.target === 'inactive') return { tone: 'ok', msg: 'Activated' };
      if (p && p.target === 'version_drift') return { tone: 'ok', msg: 'Updated' };
      return { tone: 'ok', msg: 'Installed & activated' };
    }
    function reset() { if (timer) clearTimeout(timer); st.rowState = {}; st.phase = 'idle'; }
    function start(slugs) {
      if (timer) clearTimeout(timer);
      st.phase = 'pushing'; st.rowState = {}; slugs.forEach(function (s) { st.rowState[s] = { tone: 'pending', msg: 'Queued' }; });
      var i = 0; render();
      timer = setTimeout(function tick() {
        if (i >= slugs.length) { st.phase = 'done'; render(); return; }
        var slug = slugs[i];
        st.rowState[slug] = { tone: 'running', msg: 'Pushing…' }; render();
        timer = setTimeout(function () {
          st.rowState[slug] = finalFor(slug); i += 1; render();
          timer = setTimeout(tick, 260);
        }, 520);
      }, 250);
    }
    return { get rowState() { return st.rowState; }, get phase() { return st.phase; }, start: start, reset: reset };
  })();

  var acss = (function () {
    var A = D.acss;
    var st = { status: 'idle', steps: { step1: 'pending', step2: 'pending', step3: 'pending' }, prog: { processed: 0, total: 0 }, lines: [], flaggedShown: false };
    var timers = [];
    function time() { var d = new Date(); return d.toTimeString().slice(0, 8); }
    function reset() { timers.forEach(clearTimeout); timers = []; st.status = 'idle'; st.steps = { step1: 'pending', step2: 'pending', step3: 'pending' }; st.prog = { processed: 0, total: 0 }; st.lines = []; st.flaggedShown = false; }
    function start() {
      timers.forEach(clearTimeout); timers = [];
      st.status = 'running'; st.lines = []; st.flaggedShown = false; st.steps = { step1: 'pending', step2: 'pending', step3: 'pending' }; st.prog = { processed: 0, total: 0 };
      var at = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
      var log = function (s, m) { st.lines = st.lines.concat([{ t: time(), s: s, m: m }]); };
      var clock = 0, step = RUN_SPEED;
      clock += 300; at(clock, function () { st.steps.step1 = 'running'; render(); });
      clock += step; at(clock, function () { st.steps.step1 = 'done'; log('ok', 'ACSS settings migrated to v4 schema — 42 variables remapped'); render(); });
      clock += 300; at(clock, function () { st.steps.step2 = 'running'; render(); });
      var total = A.postsTotal, batches = 6;
      for (var b = 1; b <= batches; b++) { clock += Math.round(step * 0.55); (function (processed) { at(clock, function () { st.prog = { processed: processed, total: total }; render(); }); })(Math.round((total / batches) * b)); }
      clock += 200; at(clock, function () {
        st.steps.step2 = 'done';
        log('warn', total + ' posts scanned — ' + A.converted + ' conversions, ' + A.flagged + ' flagged for manual review');
        log('ok', 'Post #2 [_bricks_page_content]: 12 converted — var(--space-m) → var(--space-m)');
        log('ok', 'Post #7 [_bricks_page_content]: 9 converted — var(--h1) → var(--text-h1)');
        render();
      });
      clock += 300; at(clock, function () { st.steps.step3 = 'running'; render(); });
      clock += step; at(clock, function () { st.steps.step3 = 'done'; log('warn', 'bricks_global_classes: ' + A.classesUpdated + ' class names updated — ' + A.classConversions + ' value conversions, ' + A.classFlagged + ' flagged'); render(); });
      clock += 400; at(clock, function () { st.status = 'done'; st.flaggedShown = true; log('done', 'Migration complete — regenerate ACSS CSS to apply.'); render(); });
      render();
    }
    return { get status() { return st.status; }, get steps() { return st.steps; }, get prog() { return st.prog; }, get lines() { return st.lines; }, get flaggedShown() { return st.flaggedShown; }, start: start, reset: reset };
  })();

  /* ---------------- shared bits ---------------- */
  var SPACER = '<span class="spacer"></span>';
  function Heading(title, sub, pill) {
    return '<div class="efs-head"><div class="efs-head__logo"><img src="assets/img/etch-icon.svg" alt=""></div>' +
      '<div class="efs-head__meta"><div class="efs-head__title">' + esc(title) + '</div><div class="efs-head__sub">' + esc(sub) + '</div></div>' +
      '<div class="efs-head__pill"><span class="dot"></span>' + esc(pill) + '</div></div>';
  }
  function Foot(inner) { return '<div class="efs-card__foot">' + inner + '</div>'; }
  function Console(lines, empty) {
    if (!lines || !lines.length) return '<div class="efs-console" data-theme="dark"><div class="efs-console__line" style="color:var(--text-subtle)">' + esc(empty || 'Log output will appear here…') + '</div></div>';
    return '<div class="efs-console" data-theme="dark" data-autoscroll="1">' + lines.map(function (l) {
      var g = (l.s === 'ok' || l.s === 'done') ? '✓' : l.s === 'warn' ? '!' : '→';
      return '<div class="efs-console__line"><span class="t">' + esc(l.t) + '</span><span class="g ' + l.s + '">' + g + '</span><span class="m">' + esc(l.m) + '</span></div>';
    }).join('') + '</div>';
  }
  function PhaseGrid(status, phase) {
    return '<div class="efs-phasegrid">' + D.phases.map(function (p, i) {
      var s = status === 'done' ? 'done' : status !== 'running' ? 'idle' : i < phase ? 'done' : i === phase ? 'active' : 'idle';
      var icn = s === 'done' ? I('circle-check') : s === 'active' ? I('loader-circle', 'spin') : I('circle');
      var mod = s === 'done' ? ' efs-phasecard--done' : s === 'active' ? ' efs-phasecard--active' : '';
      return '<div class="efs-phasecard' + mod + '"><span class="efs-phasecard__icn">' + icn + '</span>' +
        '<span><span class="efs-phasecard__label" style="display:block">' + esc(p.label) + '</span><span class="efs-phasecard__detail">' + esc(p.detail) + '</span></span></div>';
    }).join('') + '</div>';
  }
  function disc(label, bodyHTML, defaultOpen) {
    var open = S.disc[label] != null ? S.disc[label] : !!defaultOpen;
    return '<div class="efs-disc' + (open ? ' is-open' : '') + '"><button class="efs-disc__btn" data-act="disc" data-arg="' + esc(label) + '">' + I('chevron-down') + esc(label) + '</button>' +
      (open ? '<div class="efs-disc__panel">' + bodyHTML + '</div>' : '') + '</div>';
  }

  /* ---------------- screens ---------------- */
  function ScreenDashboard() {
    var tiles = D.tiles.map(function (t) {
      return '<button class="efs-tile" data-act="drill" data-arg="' + t.cat + '"><div class="efs-tile__num">' + t.num + '</div>' +
        '<div class="efs-tile__label">' + esc(t.label) + '</div><span class="efs-tile__view">' + I('list') + 'View</span></button>';
    }).join('');
    var sys = D.system.map(function (r) {
      var icn = r.status === 'ok' ? '<span class="ok">' + I('check') + '</span>' : r.status === 'warn' ? '<span class="warn">' + I('triangle-alert') + '</span>' : '<span class="low">' + I('x') + '</span>';
      return '<div class="efs-sysrow' + (r.clickable ? ' efs-sysrow--clickable' : '') + '"' + (r.clickable ? ' data-act="flashfix"' : '') + '>' +
        '<span class="efs-sysrow__icn">' + icn + '</span><span class="efs-sysrow__label">' + esc(r.label) + '</span><span class="efs-sysrow__detail">' + esc(r.detail) + '</span></div>';
    }).join('');
    var perf = D.perf.map(function (g) {
      return '<div><div class="efs-seclbl" style="margin-bottom:10px">' + esc(g.group) + '</div><div class="efs-perfgrid">' +
        g.fields.map(function (f) { return '<div class="efs-perffield"><label>' + esc(f.label) + '</label>' + DS.input({ type: 'number', value: f.value, mono: true, size: 'sm' }) + '<span class="efs-perffield__hint">' + esc(f.hint) + '</span></div>'; }).join('') +
        '</div></div>';
    }).join('') + '<div style="display:flex;gap:8px">' + DS.btn({ size: 'sm', text: 'Save' }) + DS.btn({ size: 'sm', variant: 'ghost', text: 'Reset to defaults' }) + '</div>';
    var cleanup = '<p style="margin:0;font-size:var(--text-sm);color:var(--text-muted);line-height:1.5">Optional: delete every post revision on this source site before migrating. Revisions are never migrated — removing them only trims database weight. Live posts and pages are untouched.</p>' +
      '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span style="font-size:var(--text-sm);color:var(--text-muted)">Revisions detected: <strong style="color:var(--text-strong)">1,840</strong></span>' +
      DS.btn({ size: 'sm', iconLeft: I('eraser'), text: 'Clean revisions' }) + DS.btn({ size: 'sm', variant: 'ghost', text: 'Refresh count' }) + '</div>';

    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Migration', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<div class="efs-srccard"><div class="efs-srccard__head"><span class="efs-srccard__icon"><img src="assets/img/bricks-icon.png" alt=""></span>' +
      '<span><span class="efs-srccard__title" style="display:block">Bricks Builder detected</span><span class="efs-srccard__sub">' + esc(D.meta.sourceUrl) + ' · v' + esc(D.meta.bricksVersion) + '</span></span>' +
      '<span class="efs-srccard__pill">' + DS.badge({ tone: 'success', dot: true, text: 'Connected' }) + '</span></div>' +
      '<div class="efs-tiles">' + tiles + '</div></div>' +
      '<div class="efs-seclbl">System</div><div>' + sys + '</div>' +
      '<div class="efs-fixcard"><div style="display:flex;align-items:center;gap:8px"><span style="color:var(--warning);display:inline-flex">' + I('triangle-alert') + '</span>' +
      '<strong style="font-size:var(--text-md);color:var(--text-strong)">Increase PHP limits</strong><span style="font-size:12px;color:var(--text-muted);margin-left:auto">detected: Cloudways · LiteSpeed</span></div>' +
      '<p style="margin:0;font-size:var(--text-sm);color:var(--text-muted);line-height:1.5">Restrictive PHP limits cause most migration failures. Let the plugin write the settings for you, or apply them via your hoster.</p>' +
      '<div class="efs-fixcard__code">' + esc(D.phpRecommended) + '</div>' +
      '<div style="display:flex;gap:10px">' + DS.btn({ size: 'sm', iconLeft: I('zap'), text: 'Auto-apply limits' }) + DS.btn({ size: 'sm', variant: 'ghost', iconLeft: I('copy'), text: 'Copy snippet' }) + '</div></div>' +
      disc('Advanced settings', perf) + disc('Source site cleanup', cleanup) +
      '</div>' + Foot('<span style="font-size:var(--text-sm);color:var(--text-muted)">Have the pairing URL from your Etch site ready</span>' + SPACER +
        DS.btn({ variant: 'ghost', text: 'Logs', attrs: { 'data-act': 'navigate', 'data-arg': 'logs' } }) +
        DS.btn({ iconRight: I('arrow-right'), text: 'Start migration', attrs: { 'data-act': 'navigate', 'data-arg': 'connect' } })) +
      '</div>';
  }

  function DrillModal() {
    var cat = S.drill, data = D.drill[cat];
    var total = data.groups.reduce(function (s, g) { return s + g.count; }, 0);
    var iconFor = cat === 'templates' ? 'layout-template' : cat === 'fields' ? 'puzzle' : 'file-text';
    var ql = S.drillQuery.trim().toLowerCase();
    var groups = data.groups.map(function (g) {
      var items = ql ? g.items.filter(function (it) { return it.toLowerCase().indexOf(ql) > -1; }) : g.items;
      if (ql && items.length === 0) return '';
      var remaining = g.count - g.items.length;
      return '<div' + (g.excluded ? ' class="efs-modal__excluded"' : '') + '><div class="efs-modal__group-h">' +
        '<span class="efs-modal__group-name">' + esc(g.label) + '</span>' + DS.badge({ tone: g.excluded ? 'neutral' : 'etch', size: 'sm', text: g.excluded ? 'excluded' : g.type }) +
        '<span class="spacer"></span><span class="efs-modal__group-count">' + g.count + ' ' + (cat === 'fields' ? 'fields' : 'items') + '</span></div>' +
        items.map(function (it) { return '<div class="efs-mitem"><span class="efs-mitem__icn">' + I(iconFor) + '</span><span class="efs-mitem__name">' + esc(it) + '</span><span class="efs-mitem__type">' + (g.excluded ? '— skipped' : '→ etch') + '</span></div>'; }).join('') +
        (!ql && remaining > 0 ? '<div class="efs-modal__more">+ ' + remaining + ' more ' + esc(g.label.toLowerCase()) + '…</div>' : '') + '</div>';
    }).join('');
    return '<div class="efs-modal-ov"><div class="efs-modal" data-stop="1">' +
      '<div class="efs-modal__head"><div class="efs-modal__top"><span class="efs-modal__title">' + esc(data.title) + '</span>' +
      '<span class="efs-modal__count">' + total + ' total</span>' + DS.iconBtn({ label: 'Close', variant: 'plain', children: I('x'), attrs: { 'data-act': 'closedrill' } }) + '</div>' +
      '<span class="efs-modal__lead">' + esc(data.lead) + '</span></div>' +
      '<div class="efs-modal__search"><div class="efs-modal__searchbox">' + I('search') +
      '<input type="text" name="drill-search" placeholder="Search ' + esc(cat) + '…" value="' + esc(S.drillQuery) + '" data-model="drillQuery"></div></div>' +
      '<div class="efs-modal__body">' + groups + '</div>' +
      '<div class="efs-modal__foot"><span class="efs-modal__legend"><span class="dot"></span>Greyed groups are excluded from this migration</span>' + SPACER +
      DS.btn({ size: 'sm', variant: 'secondary', text: 'Close', attrs: { 'data-act': 'closedrill' } }) + '</div></div></div>';
  }

  function ScreenConnect() {
    var isExport = S.config.exportMode === 'export';
    var verified = conn.phase === 'done';
    var body;
    if (isExport) {
      body = DS.callout({ tone: 'info', title: 'Export mode', body: 'No pairing URL needed. All migration data is collected into a ZIP you import on the target Etch site. Click continue to configure your export.' });
    } else {
      var checks = conn.phase !== 'idle' ? '<div class="efs-checks">' + D.checks.map(function (c) {
        var s = conn.state[c.id] || 'pending';
        var icn = s === 'pass' ? I('check') : s === 'fail' ? I('x') : I('loader-circle', 'spin');
        return '<div class="efs-checkrow efs-checkrow--' + s + '"><span class="efs-checkrow__icn">' + icn + '</span>' + esc(c.label) + (c.extra && s === 'pass' ? '<span class="efs-checkrow__extra">v' + esc(c.extra) + '</span>' : '') + '</div>';
      }).join('') + '</div>' : '';
      body = '<p class="efs-card__desc">Connect your Bricks and Etch instances via a one-time pairing URL. Pairing creates a time-limited, JWT-based connection between the two WordPress installs.</p>' +
        '<div><p class="efs-field-label" style="margin-bottom:6px">Pairing URL (from Etch site)</p><div class="efs-urlwrap">' +
        DS.input({ className: 'efs-input', mono: true, value: S.connectUrl, iconLeft: I('link'), inputAttrs: { 'data-model': 'connectUrl' } }) +
        DS.btn({ variant: 'secondary', iconLeft: I('clipboard'), text: 'Paste' }) + '</div></div>' + checks +
        (verified ? '<div class="efs-status efs-status--success">Connection verified · capacity check applied. You can proceed.</div>' : '') +
        '<div class="efs-reqs"><span class="efs-seclbl">Requirements</span>' + DS.badge({ tone: 'neutral', icon: I('check'), text: 'Etch target install' }) +
        DS.badge({ tone: 'neutral', icon: I('check'), text: 'Plugin active on both' }) + DS.badge({ tone: 'neutral', icon: I('check'), text: 'PHP 8.1+' }) + '</div>';
    }
    var foot;
    if (isExport) foot = DS.btn({ iconRight: I('arrow-right'), text: 'Continue', attrs: { 'data-act': 'goNext', 'data-step': 'connection', 'data-arg': 'plugins' } });
    else if (!verified) foot = DS.btn({ iconLeft: I('link'), text: conn.phase === 'checking' ? 'Connecting…' : 'Pair sites', disabled: conn.phase === 'checking', attrs: { 'data-act': 'pair' } });
    else foot = DS.btn({ iconRight: I('arrow-right'), text: 'Continue to Plugins', attrs: { 'data-act': 'goNext', 'data-step': 'connection', 'data-arg': 'plugins' } });

    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Check & Connect', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<div class="efs-mode"><button class="' + (!isExport ? 'is-on' : '') + '" data-act="exportmode" data-arg="live">Live transfer</button>' +
      '<button class="' + (isExport ? 'is-on' : '') + '" data-act="exportmode" data-arg="export">Create export file</button></div>' + body + '</div>' +
      Foot(DS.btn({ variant: 'ghost', iconLeft: I('arrow-left'), text: 'Back', attrs: { 'data-act': 'navigate', 'data-arg': 'dashboard' } }) + SPACER + foot) + '</div>';
  }

  function ScreenPlugins() {
    var selected = S.config.selectedPlugins;
    var pushing = push.phase !== 'idle';
    function targetMeta(p) {
      if (p.target === 'match') return '<span class="efs-row__target efs-row__target--match">On target — same version, skipped</span>';
      if (p.target === 'version_drift') return '<span class="efs-row__target efs-row__target--drift">On target v' + esc(p.targetVersion) + ' — will overwrite with v' + esc(p.version) + '</span>';
      if (p.target === 'inactive') return '<span class="efs-row__target efs-row__target--inactive">Installed but inactive — will activate</span>';
      return '<span class="efs-row__target" style="color:var(--text-subtle)">Not on target — will install</span>';
    }
    var rows = D.plugins.map(function (p) {
      var on = !p.locked && selected.has(p.slug);
      var row = push.rowState[p.slug];
      var control;
      if (pushing && !p.locked) {
        var mark = row && row.tone === 'running' ? '<span class="running">' + I('loader-circle', 'spin') + '</span>' : row && row.tone === 'ok' ? '<span class="ok">✓</span>' : '<span class="pending">⋯</span>';
        control = '<span class="efs-row__push">' + mark + (row ? esc(row.msg) : '') + '</span>';
      } else if (p.locked) { control = ''; }
      else { control = DS.toggle({ checked: on, attrs: { 'data-act': 'togglePlugin', 'data-arg': p.slug } }); }
      var meta = p.locked ? '<span class="efs-row__locked">' + I('lock') + esc(p.reason) + '</span>' : (pushing ? '' : targetMeta(p));
      return '<div class="efs-row' + (on ? ' is-on' : p.locked ? '' : ' is-off') + '"><span class="efs-row__icn">' + I('plug') + '</span>' +
        '<span class="efs-row__meta"><span class="efs-row__name">' + esc(p.name) + '<span class="efs-row__ver">' + esc(p.version) + '</span></span>' + meta + '</span>' + control + '</div>';
    }).join('');
    var foot = DS.btn({ variant: 'ghost', iconLeft: I('arrow-left'), text: 'Back', attrs: { 'data-act': 'navigate', 'data-arg': 'connect' } }) + SPACER +
      DS.btn({ variant: 'ghost', text: 'Skip', attrs: { 'data-act': 'goNext', 'data-step': 'plugins', 'data-arg': 'schema', 'data-status': 'skipped' } }) +
      (push.phase === 'done'
        ? DS.btn({ iconRight: I('arrow-right'), text: 'Continue to Schema', attrs: { 'data-act': 'goNext', 'data-step': 'plugins', 'data-arg': 'schema' } })
        : DS.btn({ iconLeft: I('upload'), text: push.phase === 'pushing' ? 'Pushing…' : 'Push to target (' + selected.size + ')', disabled: push.phase === 'pushing' || selected.size === 0, attrs: { 'data-act': 'pushplugins' } }));
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Plugins', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<p class="efs-card__desc">Select which active plugins should be pushed to the target and activated there. Plugins must be active before Schema Setup so ACF and Meta Box field groups register correctly.</p>' +
      '<div class="efs-rows">' + rows + '</div>' +
      DS.callout({ tone: 'source', title: 'Why this matters', body: 'Field-group definitions reference their plugins. Activating ACF / Meta Box on the target first means the next step can register your fields cleanly.' }) +
      '</div>' + Foot(foot) + '</div>';
  }

  function ScreenSchema() {
    var en = S.config.schema;
    var rows = D.schema.map(function (g) {
      var on = en[g.id];
      return '<div class="efs-row' + (on ? ' is-on' : ' is-off') + '"><span class="efs-row__icn">' + I(g.icon) + '</span>' +
        '<span class="efs-row__meta"><span class="efs-row__name">' + esc(g.label) + '<span class="efs-row__ver">' + g.count + ' ' + (g.id === 'cpt' ? 'types' : 'fields') + '</span></span>' +
        '<span class="efs-row__sub">' + esc(g.items.join(' · ')) + '</span></span>' + DS.toggle({ checked: on, attrs: { 'data-act': 'toggleSchema', 'data-arg': g.id } }) + '</div>';
    }).join('');
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Schema Setup', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<p class="efs-card__desc">Push custom post types and field-group definitions to the target before any content moves — so posts land with their structure intact. Templates run before posts; schema runs before templates.</p>' +
      '<div class="efs-rows">' + rows + '</div>' +
      DS.callout({ tone: 'warning', title: 'Honest expectations', body: 'Most CPTs and field groups map cleanly. Unusual field types or third-party providers may need a quick check on the Etch side after the run.' }) +
      '</div>' + Foot(DS.btn({ variant: 'ghost', iconLeft: I('arrow-left'), text: 'Back', attrs: { 'data-act': 'navigate', 'data-arg': 'plugins' } }) + SPACER +
        DS.btn({ variant: 'ghost', text: 'Skip', attrs: { 'data-act': 'goNext', 'data-step': 'schema', 'data-arg': 'select', 'data-status': 'skipped' } }) +
        DS.btn({ iconLeft: I('upload'), text: 'Push schema to target', attrs: { 'data-act': 'goNext', 'data-step': 'schema', 'data-arg': 'select' } })) + '</div>';
  }

  function ScreenToken() {
    var recvDone = S.recv >= 100;
    var status = [{ k: 'Etch', v: 'v0.9.6 detected' }, { k: 'PHP version', v: '8.2.18' }, { k: 'Site URL', v: 'acme-etch.dev' }, { k: 'HTTPS', v: 'Enabled' }];
    var main;
    if (S.tokenTab === 'pair') {
      var genBlock = !S.tokenGenerated
        ? DS.btn({ iconLeft: I('key-round'), text: 'Generate URL', attrs: { 'data-act': 'tokengen' } })
        : '<p class="efs-field-label" style="margin-bottom:6px">Generated URL</p><div class="efs-urlwrap">' +
          DS.input({ className: 'efs-input', mono: true, readOnly: true, value: 'https://acme-etch.dev/#_efs_pair=3f9c0a14d2e8' }) +
          DS.btn({ variant: 'secondary', iconLeft: I('copy'), text: 'Copy' }) + '</div><span class="efs-tokenmeta">' + I('clock') + 'Valid once · expires after 15 minutes</span>';
      var recvBlock = S.recv < 0
        ? DS.callout({ tone: 'info', title: 'Receive mode', body: 'When the Bricks site starts pushing, this screen shows live receive progress. Trigger a demo to preview it.' })
        : '<div class="efs-recv' + (recvDone ? ' efs-recv--done' : '') + '"><div class="efs-recv__head"><span class="efs-recv__title">' + (recvDone ? 'Migration received' : 'Receiving migration') + '</span>' +
          DS.badge({ tone: recvDone ? 'etch' : 'info', dot: !recvDone, text: recvDone ? 'Complete' : 'Etch receive mode' }) + '</div>' +
          '<p class="efs-recv__sub">' + (recvDone ? 'Incoming data from acme-bricks.dev has been processed.' : 'Incoming data from acme-bricks.dev is being processed.') + '</p>' +
          DS.progress({ value: S.recv, tone: 'arc', size: 'lg', valueText: S.recv + '%' }) +
          '<span class="efs-recv__items">' + Math.round((S.recv / 100) * 318) + ' / 318 items · templates, posts, media</span>' +
          (recvDone ? DS.btn({ size: 'sm', iconRight: I('arrow-right'), text: 'View received content', attrs: { style: 'margin-top:4px' } }) : '') + '</div>';
      main = '<p class="efs-card__desc">Create a one-time pairing URL and paste it on the Bricks site, in the “Check & Connect” step. You can watch the migration status from here.</p>' + genBlock + recvBlock;
    } else {
      main = '<p class="efs-card__desc">Upload an export ZIP created on the Bricks site to import all content, CSS, media, and schema data — no live connection required.</p>' +
        '<div class="efs-drop"><div class="efs-drop__icn">' + I('upload-cloud') + '</div><div class="efs-drop__label">Drop ZIP files here or click to select</div><div class="efs-drop__hint">Main export + all media parts in one drop</div></div>' +
        DS.btn({ disabled: true, iconLeft: I('play'), text: 'Start import' });
    }
    var foot = '';
    if (S.tokenTab === 'pair') {
      var fbtn = S.recv < 0 ? DS.btn({ variant: 'ghost', iconLeft: I('radio'), text: 'Simulate incoming migration', attrs: { 'data-act': 'tokenrecv' } })
        : !recvDone ? DS.btn({ variant: 'ghost', disabled: true, iconLeft: I('loader-circle', 'spin'), text: 'Receiving…' })
          : DS.btn({ variant: 'ghost', iconLeft: I('rotate-cw'), text: 'Reset', attrs: { 'data-act': 'tokenreset' } });
      foot = Foot('<span style="font-size:var(--text-sm);color:var(--text-muted)">The migration key is generated automatically in the background.</span>' + SPACER + fbtn);
    }
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Token Generator', 'v' + D.meta.pluginVersion + ' · Etch site', 'Etch active') +
      '<div class="efs-mode"><button class="' + (S.tokenTab === 'pair' ? 'is-on' : '') + '" data-act="tokentab" data-arg="pair">Generate URL</button>' +
      '<button class="' + (S.tokenTab === 'import' ? 'is-on' : '') + '" data-act="tokentab" data-arg="import">Import from file</button></div>' + main +
      '<div class="efs-seclbl" style="margin-top:4px">System status</div><div class="efs-statusrows">' +
      status.map(function (s) { return '<div class="efs-statusrow"><span class="efs-statusrow__k">' + esc(s.k) + '</span><span class="efs-statusrow__v">' + esc(s.v) + '</span></div>'; }).join('') + '</div>' +
      '</div>' + foot + '</div>';
  }

  function ScreenSelect() {
    var cfg = S.config;
    var enabledTypes = D.postTypes.filter(function (p) { return cfg.types[p.slug]; }).length;
    var cfActive = D.cfGroups.filter(function (g) { return cfg.cf[g.id]; }).length;
    var body;
    if (S.selectTab === 'content') {
      var typeRows = D.postTypes.map(function (p) {
        var status = cfg.types[p.slug] ? (p.mapped ? 'mapped' : 'review') : 'excluded';
        return DS.mapRow({ control: DS.toggle({ checked: !!cfg.types[p.slug], attrs: { 'data-act': 'toggleType', 'data-arg': p.slug } }), icon: I('file-text'), source: p.label, sourceType: p.count + ' items', target: p.target || '— choose —', status: status });
      }).join('');
      var mediaRadio = [['disabled', 'Exclude', 'No media'], ['used_only', 'Used only', '~640 files'], ['all', 'All media', '1,204 files']].map(function (a) {
        return '<button class="' + (cfg.mediaScope === a[0] ? 'is-on' : '') + '" data-act="mediascope" data-arg="' + a[0] + '"><span class="efs-radio__t">' + a[1] + '</span><span>' + a[2] + '</span></button>';
      }).join('');
      body = '<div class="efs-seclbl">Post types → Etch mapping</div><div class="efs-rows">' + typeRows + '</div>' +
        '<div class="efs-seclbl">Templates</div><div class="efs-row" style="border:1px solid var(--border-default);border-radius:var(--radius-md)">' +
        '<span class="efs-row__icn">' + I('layout-template') + '</span><span class="efs-row__meta"><span class="efs-row__name">42 Bricks templates</span><span class="efs-row__sub">Header, footer, single, archive, loop items</span></span>' +
        DS.toggle({ checked: cfg.includeIndex, label: '+ index', attrs: { 'data-act': 'cfgToggle', 'data-arg': 'includeIndex' } }) + '</div>' +
        '<div class="efs-seclbl">Media</div><div class="efs-radio">' + mediaRadio + '</div>' +
        '<div class="efs-row" style="border:1px solid var(--border-default);border-radius:var(--radius-md)"><span class="efs-row__icn">' + I('scissors') + '</span>' +
        '<span class="efs-row__meta"><span class="efs-row__name">Restrict CSS to used classes</span><span class="efs-row__sub">Only export classes actually referenced by migrated content</span></span>' +
        DS.toggle({ checked: cfg.restrictCss, attrs: { 'data-act': 'cfgToggle', 'data-arg': 'restrictCss' } }) + '</div>' +
        '<div class="efs-seclbl">Fonts & forms</div><div class="efs-rows">' +
        '<div class="efs-row' + (cfg.includeFonts ? ' is-on' : ' is-off') + '"><span class="efs-row__icn">' + I('type') + '</span><span class="efs-row__meta"><span class="efs-row__name">Custom fonts</span><span class="efs-row__sub">' + esc(D.fonts.map(function (f) { return f.label; }).join(', ')) + ' · 6 files</span></span>' + DS.toggle({ checked: cfg.includeFonts, attrs: { 'data-act': 'cfgToggle', 'data-arg': 'includeFonts' } }) + '</div>' +
        '<div class="efs-row' + (cfg.includeForms ? ' is-on' : ' is-off') + '"><span class="efs-row__icn">' + I('square-check-big') + '</span><span class="efs-row__meta"><span class="efs-row__name">Forms</span><span class="efs-row__sub">WS Form (2) + Fluent Forms (1) · with submissions</span></span>' + DS.toggle({ checked: cfg.includeForms, attrs: { 'data-act': 'cfgToggle', 'data-arg': 'includeForms' } }) + '</div>' +
        '<div class="efs-row' + (cfg.includeAcss ? ' is-on' : ' is-off') + '"><span class="efs-row__icn">' + I('palette') + '</span><span class="efs-row__meta"><span class="efs-row__name">Automatic.css settings</span><span class="efs-row__sub">Normalise ACSS v3 → v4 scale and tokens</span></span>' + DS.toggle({ checked: cfg.includeAcss, attrs: { 'data-act': 'cfgToggle', 'data-arg': 'includeAcss' } }) + '</div></div>';
    } else {
      var cfRows = D.cfGroups.map(function (g) {
        return '<div class="efs-row' + (cfg.cf[g.id] ? ' is-on' : ' is-off') + '"><span class="efs-row__icn">' + I('puzzle') + '</span>' +
          '<span class="efs-row__meta"><span class="efs-row__name">' + esc(g.label) + DS.badge({ tone: 'neutral', size: 'sm', text: g.provider }) + '</span><span class="efs-row__sub">' + g.fields + ' fields</span></span>' +
          DS.toggle({ checked: !!cfg.cf[g.id], attrs: { 'data-act': 'toggleCf', 'data-arg': g.id } }) + '</div>';
      }).join('');
      body = '<div class="efs-seclbl">Field groups</div><div class="efs-rows">' + cfRows + '</div>' +
        '<div>' + DS.input({ label: 'Exclude meta keys', mono: true, value: '_edit_lock, _bricks_page_content_2', hint: 'Comma-separated. Matching post meta will not be migrated.' }) + '</div>';
    }
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Select & Map', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<p class="efs-card__desc">Choose what to migrate and where — content, templates, and custom fields. Only what you enable crosses over.</p>' +
      '<div class="efs-itabs"><button class="efs-itab' + (S.selectTab === 'content' ? ' is-on' : '') + '" data-act="selecttab" data-arg="content">' + I('files') + 'Content & Templates<span class="efs-itab__badge">' + enabledTypes + ' types</span></button>' +
      '<button class="efs-itab' + (S.selectTab === 'fields' ? ' is-on' : '') + '" data-act="selecttab" data-arg="fields">' + I('puzzle') + 'Custom Fields<span class="efs-itab__badge">' + cfActive + ' groups</span></button></div>' + body +
      '</div>' + Foot(DS.btn({ variant: 'ghost', iconLeft: I('arrow-left'), text: 'Back', attrs: { 'data-act': 'navigate', 'data-arg': 'schema' } }) + SPACER +
        DS.btn({ iconRight: I('arrow-right'), text: 'Continue to Preview', attrs: { 'data-act': 'goNext', 'data-step': 'select', 'data-arg': 'preview' } })) + '</div>';
  }

  function ScreenPreview() {
    var cfg = S.config;
    var items = D.postTypes.filter(function (p) { return cfg.types[p.slug]; }).reduce(function (s, p) { return s + p.count; }, 0);
    var mappings = D.postTypes.filter(function (p) { return cfg.types[p.slug] && p.target; }).map(function (p) { return p.slug + ' → ' + p.target; }).join(', ');
    var mediaTxt = cfg.mediaScope === 'disabled' ? 'Excluded' : cfg.mediaScope === 'all' ? '1,204 files · all' : '~640 files · used only';
    var cfFields = D.cfGroups.filter(function (g) { return cfg.cf[g.id]; }).reduce(function (s, g) { return s + g.fields; }, 0);
    var cfGroups = D.cfGroups.filter(function (g) { return cfg.cf[g.id]; }).length;
    var rows = [
      { icn: 'files', label: items + ' content items', detail: mappings || 'No mappings selected' },
      { icn: 'image', label: 'Media', detail: mediaTxt },
      { icn: 'layout-template', label: '42 Bricks templates', detail: cfg.includeIndex ? '+ index template' : 'without index template' },
      { icn: 'puzzle', label: 'Custom fields', detail: cfGroups + ' groups · ' + cfFields + ' fields' },
      { icn: 'type', label: 'Fonts & extras', detail: [cfg.includeFonts && 'fonts', cfg.includeForms && 'forms', cfg.includeAcss && 'ACSS'].filter(Boolean).join(', ') || 'none' },
    ].map(function (r) { return '<div class="efs-sumrow"><span class="efs-sumrow__icn">' + I(r.icn) + '</span><span class="efs-sumrow__label">' + esc(r.label) + '</span><span class="efs-sumrow__detail">' + esc(r.detail) + '</span></div>'; }).join('');
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Preview', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<p class="efs-card__desc">Review what will be migrated before the process starts. Templates run before posts; the workflow is re-runnable if you need to retry.</p>' +
      DS.callout({ tone: 'warning', title: 'One last check', body: 'max_input_vars is 1000 — recommended ≥ 3000. Large migrations may be truncated. Apply the PHP-limits fix from the dashboard if you hit issues.' }) + rows +
      '</div>' + Foot(DS.btn({ variant: 'ghost', iconLeft: I('arrow-left'), text: 'Back', attrs: { 'data-act': 'navigate', 'data-arg': 'select' } }) + SPACER +
        DS.btn({ iconRight: I('arrow-right'), text: cfg.exportMode === 'export' ? 'Create export' : 'Start migration', attrs: { 'data-act': 'goNext', 'data-step': 'preview', 'data-arg': 'migrate' } })) + '</div>';
  }

  function MigrateRun() {
    var counter = run.status === 'running' ? 'phase ' + Math.min(run.phase + 1, D.phases.length) + ' / ' + D.phases.length : run.status === 'done' ? 'complete' : '';
    var foot = run.status === 'done'
      ? DS.btn({ iconRight: I('arrow-right'), text: 'View summary', attrs: { 'data-act': 'navigate', 'data-arg': 'post' } })
      : DS.btn({ variant: 'danger', iconLeft: I('x'), text: 'Cancel', attrs: { 'data-act': 'cancelrun' } });
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading(run.status === 'done' ? 'Migration complete' : 'Migration running…', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<div class="efs-prog"><div class="efs-prog__pct">' + run.pct() + '%</div><div style="width:100%;max-width:440px">' + DS.progress({ value: run.pct(), tone: 'arc', size: 'lg', showValue: false }) + '</div><div class="efs-prog__counter">' + counter + '</div></div>' +
      PhaseGrid(run.status, run.phase) + Console(run.lines, 'Starting migration…') +
      '</div>' + Foot(SPACER + foot) + '</div>';
  }

  function MigrateFailure() {
    var lvlTone = function (l) { return l === 'error' ? 'danger' : l === 'warning' ? 'warning' : 'info'; };
    var copied = !!S.copied.faildiag;
    var list = D.failLogs.map(function (l) {
      return '<div class="efs-failrow">' + DS.badge({ tone: lvlTone(l.level), size: 'sm', text: l.level }) +
        '<span class="efs-failrow__ts">' + esc(l.ts) + '</span><span class="efs-failrow__tag">' + esc(l.tag) + '</span><span class="efs-failrow__msg">' + esc(l.message) + '</span></div>';
    }).join('');
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Migration failed', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<div class="efs-prog"><div class="efs-prog__pct" style="color:var(--danger)">62%</div><div style="width:100%;max-width:440px">' + DS.progress({ value: 62, tone: 'source', size: 'lg', showValue: false }) + '</div><div class="efs-prog__counter" style="color:var(--danger)">stopped at phase 8 / 10 · media</div></div>' +
      DS.callout({ tone: 'danger', title: 'Migration stopped due to an error', body: 'Target returned HTTP 500 during the media phase. 286 posts and 42 templates already transferred — the run is re-runnable and will resume where it stopped.' }) +
      '<div class="efs-failcard"><div class="efs-failcard__head"><span class="efs-failcard__title">Recent log entries</span>' + SPACER +
      DS.btn({ size: 'sm', variant: 'ghost', iconLeft: I(copied ? 'check' : 'clipboard'), text: copied ? 'Copied' : 'Copy diagnostics', attrs: { 'data-act': 'copyfail' } }) +
      DS.btn({ size: 'sm', variant: 'ghost', iconLeft: I('scroll-text'), text: 'Open full logs', attrs: { 'data-act': 'navigate', 'data-arg': 'logs' } }) + '</div>' +
      '<div class="efs-failcard__list">' + list + '</div></div>' +
      '</div>' + Foot(DS.btn({ variant: 'ghost', iconLeft: I('arrow-left'), text: 'Back to dashboard', attrs: { 'data-act': 'navigate', 'data-arg': 'dashboard' } }) + SPACER +
        DS.btn({ iconLeft: I('rotate-cw'), text: 'Retry migration', attrs: { 'data-act': 'retry' } })) + '</div>';
  }

  function MigrateExport() {
    var done = S._exportDone;
    var parts = [{ name: 'bricks2etch-data.zip', size: '4.2 MB', primary: true }, { name: 'media-part-01.zip', size: '48.0 MB' }, { name: 'media-part-02.zip', size: '48.0 MB' }, { name: 'media-part-03.zip', size: '22.6 MB' }];
    var dl = done ? DS.callout({ tone: 'success', title: 'Your export is ready', body: 'Download all files and import them on the target Etch site via Token Generator → Import from file. No live connection needed.' }) +
      '<div class="efs-dllist">' + parts.map(function (p) {
        return '<div class="efs-dlrow' + (p.primary ? ' efs-dlrow--primary' : '') + '"><span class="efs-dlrow__icn">' + I('file-archive') + '</span><span class="efs-dlrow__name">' + esc(p.name) + '</span><span class="efs-dlrow__size">' + esc(p.size) + '</span>' +
          DS.btn({ size: 'sm', variant: p.primary ? 'primary' : 'secondary', iconLeft: I('download'), text: 'Download' }) + '</div>';
      }).join('') + '</div>' : '';
    var foot = done ? DS.btn({ iconLeft: I('check'), text: 'Back to dashboard', attrs: { 'data-act': 'navigate', 'data-arg': 'dashboard' } })
      : DS.btn({ variant: 'danger', iconLeft: I('x'), text: 'Cancel', attrs: { 'data-act': 'navigate', 'data-arg': 'dashboard' } });
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading(done ? 'Export complete' : 'Creating export…', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<div class="efs-prog"><div class="efs-prog__pct">' + (done ? '100' : '60') + '%</div><div style="width:100%;max-width:440px">' + DS.progress({ value: done ? 100 : 60, tone: 'arc', size: 'lg', showValue: false }) + '</div><div class="efs-prog__counter">' + (done ? 'ready to download' : 'collecting migration data…') + '</div></div>' + dl +
      '</div>' + Foot(SPACER + foot) + '</div>';
  }

  function ScreenPost() {
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Migration complete', 'v' + D.meta.pluginVersion + ' · Bricks → Etch', 'Bricks active') +
      '<div class="efs-success"><span class="efs-success__check">' + I('check') + '</span><span class="efs-success__title">All done — review on Etch</span>' +
      '<span class="efs-success__sub">286 posts, 42 templates, 1,204 media files and your field data are now on acme-etch.dev. 1 item is queued for review (Hero Slider). QA the queued items, then go live.</span></div>' +
      DS.callout({ tone: 'source', title: '1 item needs follow-up', body: 'Interactive specialty elements (sliders, tabs, Frames) may need a quick manual pass on the Etch side — that is expected, not a failure.' }) +
      '</div>' + Foot(DS.btn({ variant: 'ghost', iconLeft: I('scroll-text'), text: 'View logs', attrs: { 'data-act': 'navigate', 'data-arg': 'logs' } }) + SPACER +
        DS.btn({ iconLeft: I('check'), text: 'Done', attrs: { 'data-act': 'done' } })) + '</div>';
  }

  function ScreenLogs() {
    var mig = D.logs.filter(function (l) { return l.source === 'migration'; }).length;
    var sec = D.logs.filter(function (l) { return l.source === 'security'; }).length;
    var rows = D.logs.filter(function (l) { return l.source === S.logSrc; });
    if (S.logQuick === 'errors') rows = rows.filter(function (l) { return ['error', 'warning'].indexOf(l.level) > -1; });
    if (S.logQuick === 'media') rows = rows.filter(function (l) { return l.component === 'media'; });
    if (S.logQuick === 'http') rows = rows.filter(function (l) { return (l.code || '').indexOf('http') > -1; });
    var quick = [['all', 'All'], ['errors', 'Errors & warnings'], ['media', 'Media'], ['http', 'Target HTTP']].map(function (a) {
      return '<button class="' + (S.logQuick === a[0] ? 'is-on' : '') + '" data-act="logquick" data-arg="' + a[0] + '">' + a[1] + '</button>';
    }).join('');
    var list = rows.length === 0 ? '<div class="efs-empty">No logs match the current filters.</div>'
      : '<div class="efs-loglist">' + rows.map(function (l) {
        return '<div class="efs-logrow"><span class="efs-logrow__time">' + esc(l.time) + '</span><span class="efs-logrow__badge efs-logrow__badge--' + l.level + '">' + esc(l.level) + '</span>' +
          '<span class="efs-logrow__body"><span class="efs-logrow__msg" style="display:block">' + esc(l.message) + '</span>' +
          '<span class="efs-logrow__sub">' + [l.component && 'component:' + l.component, l.phase && 'phase:' + l.phase, l.code && 'code:' + l.code].filter(Boolean).join(' · ') + '</span></span></div>';
      }).join('') + '</div>';
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Logs', 'v' + D.meta.pluginVersion + ' · Overview', 'Logs') +
      '<div class="efs-logbar"><div class="efs-logtabs"><button class="efs-logtab' + (S.logSrc === 'migration' ? ' is-on' : '') + '" data-act="logsrc" data-arg="migration">Migration<span class="efs-logtab__count">' + mig + '</span></button>' +
      '<button class="efs-logtab' + (S.logSrc === 'security' ? ' is-on' : '') + '" data-act="logsrc" data-arg="security">Security<span class="efs-logtab__count">' + sec + '</span></button></div>' +
      '<div class="efs-logactions">' + DS.btn({ size: 'sm', iconLeft: I('package'), text: 'Support bundle' }) + DS.btn({ size: 'sm', variant: 'ghost', iconLeft: I('refresh-cw'), text: 'Refresh' }) + '</div></div>' +
      '<div class="efs-logquick">' + quick + '</div>' +
      '<div class="efs-logfilters">' + DS.select({ label: 'Severity', size: 'sm', options: ['All', 'Info', 'Warning', 'Error', 'Critical'] }) +
      DS.select({ label: 'Component', size: 'sm', options: ['All', 'media', 'templates', 'css', 'plugins'] }) +
      '<div style="flex:1;min-width:160px">' + DS.input({ size: 'sm', label: 'Search', placeholder: 'event code, phase, message', iconLeft: I('search') }) + '</div></div>' + list +
      '</div></div>';
  }

  function ScreenLicense() {
    var L = D.license;
    var mask = function (k) { return k.slice(0, 8) + '••••••••' + k.slice(-4); };
    var body;
    if (S.licenseActive) {
      body = '<div class="efs-lic"><div class="efs-lic__head"><span class="efs-lic__icn">' + I('badge-check') + '</span>' +
        '<span class="efs-lic__meta"><span class="efs-lic__plan">' + esc(L.plan) + '</span><span class="efs-lic__sites">' + esc(L.sites) + '</span></span>' + DS.badge({ tone: 'success', dot: true, text: 'Active' }) + '</div>' +
        '<div class="efs-lic__rows"><div class="efs-lic__row"><span class="k">License key</span><span class="v" style="font-family:var(--font-mono)">' + esc(mask(S.licenseKey)) + '</span></div>' +
        '<div class="efs-lic__row"><span class="k">Activated</span><span class="v">' + esc(L.activatedOn) + '</span></div></div></div>';
    } else {
      body = '<p class="efs-card__desc">A valid license is required to run migrations. Enter your key below — once active, this page loads the migration dashboard automatically.</p>' +
        '<div><p class="efs-field-label" style="margin-bottom:6px">License key</p><div class="efs-urlwrap">' +
        DS.input({ className: 'efs-input', mono: true, value: S.licenseKey, iconLeft: I('key-round'), placeholder: 'b2e_xxxxxxxxxxxx', inputAttrs: { 'data-model': 'licenseKey' } }) +
        DS.btn({ iconLeft: S.licenseBusy ? I('loader-circle', 'spin') : I('badge-check'), text: S.licenseBusy ? 'Activating…' : 'Activate license', disabled: S.licenseBusy, attrs: { 'data-act': 'licactivate' } }) + '</div></div>' +
        DS.callout({ tone: 'warning', title: 'Migrations are gated', body: 'Without an active license the wizard stays read-only. You can still pair and explore, but the run is blocked at start.' });
    }
    var foot = '<span style="font-size:var(--text-sm);color:var(--text-muted)">Manage billing & sites in your Bricks2Etch account</span>' + SPACER +
      (S.licenseActive ? DS.btn({ variant: 'ghost', iconLeft: I('power'), text: 'Deactivate', attrs: { 'data-act': 'licdeactivate' } }) : '') +
      DS.btn({ variant: 'secondary', iconRight: I('external-link'), text: 'Open account' });
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('License', 'v' + D.meta.pluginVersion + ' · ' + (S.licenseActive ? 'License active' : 'License required'), S.licenseActive ? 'License active' : 'License required') + body +
      '</div>' + Foot(foot) + '</div>';
  }

  function ScreenConverter() {
    var A = D.acss;
    var stepIcon = function (st) { return st === 'done' ? I('circle-check') : st === 'running' ? I('loader-circle', 'spin') : st === 'error' ? I('circle-x') : I('circle'); };
    var totalFlagged = A.flagged + A.classFlagged;
    var steps = A.steps.map(function (s, idx) {
      var st = acss.steps[s.id]; var isStep2 = s.id === 'step2';
      return '<div class="efs-cstep efs-cstep--' + st + '"><span class="efs-cstep__icn">' + stepIcon(st) + '</span><span class="efs-cstep__num">' + (idx + 1) + '</span>' +
        '<span class="efs-cstep__meta"><span class="efs-cstep__label">' + esc(s.label) + '</span><span class="efs-cstep__detail">' + esc(s.detail) + '</span></span>' +
        (isStep2 && acss.prog.total > 0 ? '<span class="efs-cstep__prog">' + acss.prog.processed + ' / ' + acss.prog.total + '</span>' : '') +
        (st === 'done' && !isStep2 ? '<span class="efs-cstep__done">done</span>' : '') + '</div>';
    }).join('');
    var flagbar = (acss.flaggedShown && totalFlagged > 0)
      ? '<div class="efs-flagbar"><span class="efs-flagbar__icn">' + I('flag') + '</span><span class="efs-flagbar__txt"><strong>' + totalFlagged + ' conversions flagged</strong> for manual review — nothing was changed automatically.</span>' +
        DS.btn({ size: 'sm', variant: 'secondary', iconRight: I('arrow-right'), text: 'View flagged', attrs: { 'data-act': 'showflagged' } }) + '</div>' : '';
    var foot = (acss.status === 'done' ? DS.btn({ variant: 'ghost', iconLeft: I('rotate-cw'), text: 'Run again', attrs: { 'data-act': 'acssreset' } }) : '<span style="font-size:var(--text-sm);color:var(--text-muted)">Runs three steps in order · safe to re-run</span>') + SPACER +
      (acss.status === 'done' ? DS.btn({ iconRight: I('external-link'), text: 'Regenerate ACSS CSS' })
        : DS.btn({ size: 'lg', iconLeft: I(acss.status === 'running' ? 'loader-circle' : 'play', acss.status === 'running' ? 'spin' : ''), text: acss.status === 'running' ? 'Converting…' : 'Start migration', disabled: acss.status === 'running', attrs: { 'data-act': 'acssstart' } }));
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('ACSS 3 → 4 Converter', 'Tools · Automatic.css migration', 'ACSS 4 active') +
      '<p class="efs-card__desc">Convert legacy Automatic.css v2/v3 data to the ACSS 4 format on this Bricks site — settings, element CSS tokens, and global classes. Patterns that can’t be migrated safely are flagged instead of rewritten blindly.</p>' +
      DS.callout({ tone: 'warning', title: 'Create a database backup before starting', body: 'This updates WordPress options and post meta in place. Some changes can’t be undone without a restore.' }) +
      '<div class="efs-detected"><span class="efs-detected__item">' + I('palette') + 'ACSS <strong>' + esc(A.acssVersion) + '</strong></span><span class="efs-detected__sep"></span><span class="efs-detected__item">' + I('layout-template') + 'Bricks <strong>' + esc(A.bricksVersion) + '</strong></span></div>' +
      '<div class="efs-csteps">' + steps + '</div>' + (acss.status !== 'idle' ? Console(acss.lines, 'Conversion log will appear here…') : '') + flagbar +
      '</div>' + Foot(foot) + '</div>';
  }

  function FlaggedModal() {
    var items = D.acss.flaggedItems;
    var ql = S.flaggedQuery.trim().toLowerCase();
    var groups = [{ label: 'Bricks elements', kind: 'post', icon: 'file-text' }, { label: 'Global classes', kind: 'class', icon: 'braces' }].map(function (g) {
      var rows = items.filter(function (it) { return it.kind === g.kind && (!ql || (it.ref + it.path + it.before + it.reason).toLowerCase().indexOf(ql) > -1); });
      if (rows.length === 0) return '';
      return '<div><div class="efs-modal__group-h"><span class="efs-modal__group-name">' + esc(g.label) + '</span>' + DS.badge({ tone: 'warning', size: 'sm', text: rows.length + ' flagged' }) + '</div>' +
        rows.map(function (it) {
          return '<div class="efs-flag"><div class="efs-flag__top"><span class="efs-flag__icn">' + I(g.icon) + '</span><span class="efs-flag__ref">' + esc(it.ref) + '</span><span class="efs-flag__path">' + esc(it.path) + '</span></div>' +
            '<div class="efs-flag__diff"><code class="efs-flag__before">' + esc(it.before) + '</code>' + I('arrow-right') + '<code class="efs-flag__after">' + esc(it.after) + '</code></div>' +
            '<div class="efs-flag__reason">' + esc(it.reason) + '</div></div>';
        }).join('') + '</div>';
    }).join('');
    return '<div class="efs-modal-ov"><div class="efs-modal" data-stop="1">' +
      '<div class="efs-modal__head"><div class="efs-modal__top"><span class="efs-modal__title">Flagged for manual review</span><span class="efs-modal__count">' + items.length + ' items</span>' +
      DS.iconBtn({ label: 'Close', variant: 'plain', children: I('x'), attrs: { 'data-act': 'closeflagged' } }) + '</div>' +
      '<span class="efs-modal__lead">These ACSS3 patterns can’t be rewritten safely without context, so they were left untouched and flagged. Review each on the Etch/Bricks side before regenerating CSS.</span></div>' +
      '<div class="efs-modal__search"><div class="efs-modal__searchbox">' + I('search') + '<input type="text" name="flagged-search" placeholder="Search flagged…" value="' + esc(S.flaggedQuery) + '" data-model="flaggedQuery"></div></div>' +
      '<div class="efs-modal__body">' + groups + '</div>' +
      '<div class="efs-modal__foot"><span class="efs-modal__legend">' + I('info') + 'Nothing here was changed automatically</span>' + SPACER + DS.btn({ size: 'sm', variant: 'secondary', text: 'Close', attrs: { 'data-act': 'closeflagged' } }) + '</div></div></div>';
  }

  var C2E_EXISTING = ['.btn', 'h1', '.card', '.section', 'body', '.container', '.btn--primary'];
  var C2E_SAMPLE = '.hero__title {\n  font-size: clamp(2rem, 5vw, 4rem);\n  letter-spacing: -0.02em;\n  color: var(--text-strong);\n}\n\n.feature-card {\n  display: grid;\n  gap: 16px;\n  padding: 24px;\n}\n\n.btn {\n  padding: 12px 22px;\n  border-radius: 8px;\n}\n\nh1 { line-height: 1.05; }\n\n@media (max-width: 768px) {\n  .hero__title { font-size: 2rem; }\n}\n\n@keyframes fade-in {\n  from { opacity: 0; transform: translateY(8px); }\n  to   { opacity: 1; transform: translateY(0); }\n}';
  function parseCss(css) {
    var rules;
    try { var s = new CSSStyleSheet(); s.replaceSync(css); rules = s.cssRules; } catch (e) { return null; }
    var selectors = [], keyframes = false, media = false;
    (function collect(list) {
      for (var i = 0; i < list.length; i++) {
        var r = list[i];
        if (r instanceof CSSStyleRule) { r.selectorText.split(',').forEach(function (sel) { selectors.push(sel.trim()); }); }
        else if (r instanceof CSSMediaRule) { media = true; collect(r.cssRules); }
        else if (r instanceof CSSKeyframesRule) { keyframes = true; }
      }
    })(rules);
    return { selectors: selectors.filter(function (v, i, a) { return v && a.indexOf(v) === i; }), keyframes: keyframes, media: media };
  }
  function cssAnalyze() {
    var css = S.cssText != null ? S.cssText : C2E_SAMPLE;
    var parsed = parseCss(css); if (!parsed) return null;
    var existing = parsed.selectors.filter(function (s) { return C2E_EXISTING.indexOf(s) > -1; });
    var fresh = parsed.selectors.filter(function (s) { return C2E_EXISTING.indexOf(s) === -1; });
    return { imported: fresh.length, overwritten: S.cssOverwrite ? existing.length : 0, skipped: S.cssOverwrite ? 0 : existing.length, keyframes: parsed.keyframes, media: parsed.media, imported_selectors: fresh, overwritten_selectors: S.cssOverwrite ? existing : [], skipped_selectors: S.cssOverwrite ? [] : existing };
  }
  function ScreenCssToEtch() {
    var css = S.cssText != null ? S.cssText : C2E_SAMPLE;
    var notice = S.cssNotice ? '<div class="efs-c2e-notice efs-c2e-notice--' + S.cssNotice.type + '">' + esc(S.cssNotice.msg) + '</div>' : '';
    var selList = function (list, cls) { return '<div class="efs-c2e-list">' + (list.length ? list.map(function (s) { return '<div class="efs-c2e-selrow efs-c2e-selrow--' + cls + '">' + esc(s) + '</div>'; }).join('') : '<div class="efs-c2e-selrow" style="color:var(--text-subtle)">—</div>') + '</div>'; };
    var p = S.cssPreview, preview = '';
    if (p) {
      preview = '<div class="efs-c2e-results"><div class="efs-c2e-stats">' +
        '<div class="efs-c2e-stat efs-c2e-stat--ok"><div class="efs-c2e-stat__num">' + p.imported + '</div><div class="efs-c2e-stat__label">New styles</div></div>' +
        '<div class="efs-c2e-stat efs-c2e-stat--warn"><div class="efs-c2e-stat__num">' + p.overwritten + '</div><div class="efs-c2e-stat__label">Will overwrite</div></div>' +
        '<div class="efs-c2e-stat efs-c2e-stat--skip"><div class="efs-c2e-stat__num">' + p.skipped + '</div><div class="efs-c2e-stat__label">Skipped (exist)</div></div>' +
        (p.media ? '<div class="efs-c2e-stat"><div class="efs-c2e-stat__num">' + I('check') + '</div><div class="efs-c2e-stat__label">@media → to-rem()</div></div>' : '') +
        (p.keyframes ? '<div class="efs-c2e-stat"><div class="efs-c2e-stat__num">' + I('check') + '</div><div class="efs-c2e-stat__label">@keyframes</div></div>' : '') + '</div>' +
        (p.imported_selectors.length ? '<div class="efs-c2e-seclabel">Will import</div>' + selList(p.imported_selectors, 'ok') : '') +
        (p.overwritten_selectors.length ? '<div class="efs-c2e-seclabel">Will overwrite</div>' + selList(p.overwritten_selectors, 'skip') : '') +
        (p.skipped_selectors.length ? '<div class="efs-c2e-seclabel">Skipped — already exist</div>' + selList(p.skipped_selectors, 'skip') : '') + '</div>';
    }
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('CSS → Etch', 'Tools · paste & import', 'Etch active') +
      '<p class="efs-card__desc">Paste any CSS stylesheet below. Each selector becomes an Etch style entry. <code>@media</code> conditions are converted to <code>to-rem()</code> syntax, and <code>@keyframes</code> are routed to the global stylesheet.</p>' +
      '<div><p class="efs-field-label" style="margin-bottom:6px">CSS stylesheet</p><textarea class="efs-ta" name="css-input" spellcheck="false" data-model="cssText">' + esc(css) + '</textarea></div>' + notice + preview +
      '</div>' + Foot(DS.toggle({ checked: S.cssOverwrite, label: 'Overwrite existing classes', attrs: { 'data-act': 'cssoverwrite' } }) + SPACER +
        DS.btn({ variant: 'ghost', disabled: S.cssBusy !== '', iconLeft: S.cssBusy === 'preview' ? I('loader-circle', 'spin') : I('eye'), text: S.cssBusy === 'preview' ? 'Parsing…' : 'Preview', attrs: { 'data-act': 'csspreview' } }) +
        DS.btn({ disabled: S.cssBusy !== '', iconRight: S.cssBusy === 'import' ? I('loader-circle', 'spin') : I('arrow-right'), text: S.cssBusy === 'import' ? 'Importing…' : 'Import to Etch', attrs: { 'data-act': 'cssimport' } })) + '</div>';
  }

  function ScreenDiagnostics() {
    var G = D.diagnostics;
    var copied = !!S.copied.diag;
    var lvlTone = function (l) { return l === 'error' ? 'danger' : l === 'warning' ? 'warning' : 'info'; };
    var diagRow = function (r) { return '<div class="efs-diagrow"><span class="efs-diagrow__k">' + esc(r.k) + '</span><span class="efs-diagrow__v">' + esc(r.v) + (r.hint ? '<em class="efs-diagrow__hint"> ' + esc(r.hint) + '</em>' : '') + '</span></div>'; };
    var diagCard = function (o) {
      var head = '<div class="efs-diagcard__head"><span class="efs-diagcard__title">' + (o.letter ? '<span class="efs-diagcard__letter">' + o.letter + '</span>' : '') + esc(o.title) + '</span>' +
        (o.pill ? DS.badge({ tone: o.pillTone || 'neutral', size: 'sm', text: o.pill }) : o.sub ? '<span class="efs-diagcard__sub">' + esc(o.sub) + '</span>' : '') + '</div>';
      return '<div class="efs-diagcard' + (o.full ? ' efs-diagcard--full' : '') + '">' + head + '<div class="efs-diagcard__body">' + o.children + '</div></div>';
    };
    var schedTable = '<div class="efs-diagtable-wrap"><table class="efs-diagtable"><thead><tr><th>Hook</th><th>Pending</th><th>In progress</th><th>Completed</th><th>Failed</th><th>Next (UTC)</th><th>Last done</th></tr></thead><tbody>' +
      G.scheduler.hooks.map(function (h) { return '<tr><td>' + esc(h.hook) + '</td><td>' + h.pending + '</td><td>' + h.inProgress + '</td><td>' + h.completed + '</td><td class="' + (h.failed ? 'efs-diagtable__bad' : '') + '">' + h.failed + '</td><td>' + esc(h.next) + '</td><td>' + esc(h.last) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    var migTable = '<div class="efs-diagtable-wrap"><table class="efs-diagtable"><thead><tr><th>Time</th><th>Level</th><th>Phase</th><th>Category</th><th>Message</th></tr></thead><tbody>' +
      G.migration.logs.map(function (l) { return '<tr><td>' + esc(l.time) + '</td><td>' + DS.badge({ tone: lvlTone(l.level), size: 'sm', text: l.level }) + '</td><td>' + esc(l.phase) + '</td><td>' + esc(l.cat) + '</td><td style="white-space:normal">' + esc(l.message) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    var grid = diagCard({ letter: 'A', title: 'Plugin & Build', pill: G.plugin.inSync ? 'in sync' : 'schema drift', pillTone: G.plugin.inSync ? 'success' : 'danger', children: G.plugin.rows.map(diagRow).join('') }) +
      diagCard({ letter: 'B', title: 'Server Environment', pill: G.server.warn ? 'tight limit' : 'OK', pillTone: G.server.warn ? 'warning' : 'success', children: G.server.rows.map(diagRow).join('') }) +
      diagCard({ full: true, title: 'Computed Execution Budgets', sub: 'Effective limits the headless runner uses on this server.', children: G.budgets.map(diagRow).join('') }) +
      diagCard({ full: true, letter: 'C', title: 'Action Scheduler', sub: G.scheduler.available ? 'AS table detected' : 'AS table not found', children: schedTable }) +
      diagCard({ full: true, letter: 'D', title: 'Active Migration', pill: G.migration.status, pillTone: 'info', children: G.migration.rows.map(diagRow).join('') + '<div class="efs-diagcard__sublabel">Recent log events (most recent first)</div>' + migTable });
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Diagnostics', 'v' + D.meta.pluginVersion + ' · support snapshot', 'Read-only') +
      '<p class="efs-card__desc">Read-only system snapshot for support and troubleshooting. No changes are made by viewing this page.</p>' +
      '<div class="efs-diagbar">' + DS.btn({ size: 'sm', iconLeft: I(copied ? 'check' : 'clipboard'), text: copied ? 'Copied as Markdown' : 'Copy as Markdown', attrs: { 'data-act': 'copydiag' } }) +
      DS.btn({ size: 'sm', variant: 'ghost', iconLeft: I('refresh-cw'), text: 'Refresh' }) + '<span class="efs-diagbar__ts">Snapshot taken: ' + esc(G.collectedAt) + ' UTC</span></div>' +
      '<div class="efs-diaggrid">' + grid + '</div></div></div>';
  }

  function ScreenNoBuilder() {
    return '<div class="efs-card efs-screen"><div class="efs-card__body">' +
      Heading('Neither Bricks nor Etch detected', 'v' + D.meta.pluginVersion + ' · no builder active', 'No builder') +
      '<div class="efs-nobuilder"><span class="efs-nobuilder__icn">' + I('plug-zap') + '</span>' +
      '<p class="efs-card__desc" style="text-align:center;max-width:52ch">Bricks2Etch needs either <strong>Bricks Builder</strong> or <strong>Etch</strong> active on this site. Activate one and reload this page.</p>' +
      '<p class="efs-card__desc" style="text-align:center;max-width:52ch;color:var(--text-subtle)">Bricks is required on the source site you migrate from. Etch is required on the target site you migrate to.</p></div>' +
      '</div>' + Foot(SPACER + DS.btn({ variant: 'secondary', iconLeft: I('puzzle'), text: 'Open Plugins page' })) + '</div>';
  }

  /* ---------------- sidebar + chrome ---------------- */
  function effectiveScreen() { return S.side === 'etch' ? 'token' : S.screen; }

  function renderSidebar() {
    var eff = effectiveScreen();
    function navBtn(n, group) {
      var active = group === 'states' ? (S.side === 'bricks' && eff === n.screen)
        : group === 'tools' ? (eff === n.screen)
          : (S.side === 'bricks' && eff === n.screen);
      var stepKey = SCREEN_TO_STEP[n.screen];
      var done = stepKey && S.config.sessionSteps[stepKey] != null;
      var lead = n.num ? '<span class="efs-side__num">' + n.num + '</span>' : I(n.icon);
      var check = (done && !active) ? '<span class="efs-side__check" style="margin-left:auto">' + I('check') + '</span>' : '';
      return '<button class="efs-side__btn' + (active ? ' is-active' : '') + (done ? ' is-done' : '') + '" data-act="nav" data-arg="' + n.screen + '">' + lead + '<span>' + esc(n.label) + '</span>' + check + '</button>';
    }
    return '<nav class="efs-side">' +
      '<div class="efs-side__group">Etch side</div>' +
      '<button class="efs-side__btn' + (S.side === 'etch' ? ' is-active' : '') + '" data-act="setside" data-arg="etch">' + I('key-round') + '<span>Token Generator</span></button>' +
      '<div class="efs-side__group">Bricks side</div>' + BRICKS_NAV.map(function (n) { return navBtn(n, 'bricks'); }).join('') +
      '<div class="efs-side__group">Tools</div>' + TOOLS_NAV.map(function (n) { return navBtn(n, 'tools'); }).join('') +
      '<div class="efs-side__group">States</div>' + STATES_NAV.map(function (n) { return navBtn(n, 'states'); }).join('') +
      '</nav>';
  }

  var SCREENS = {
    dashboard: ScreenDashboard, connect: ScreenConnect, plugins: ScreenPlugins, schema: ScreenSchema,
    select: ScreenSelect, preview: ScreenPreview, migrate: function () { return S.config.exportMode === 'export' ? MigrateExport() : MigrateRun(); },
    post: ScreenPost, logs: ScreenLogs, token: ScreenToken, license: ScreenLicense, converter: ScreenConverter,
    cssetch: ScreenCssToEtch, diagnostics: ScreenDiagnostics, migfail: MigrateFailure, migexport: MigrateExport, nobuilder: ScreenNoBuilder,
  };

  /* ---------------- render ---------------- */
  function render() {
    var eff = effectiveScreen();
    enterScreen(eff);
    var screenFn = SCREENS[eff] || ScreenDashboard;
    var modal = S.drill ? DrillModal() : S.flaggedOpen ? FlaggedModal() : '';
    ROOT.innerHTML =
      '<div class="efs-app' + (embedded ? ' efs-app--embedded' : '') + '" data-accent="1" data-direction="workbench">' +
      '<header class="efs-chrome"><div class="efs-chrome__brand"><img src="assets/img/etch-icon.svg" alt="">' +
      '<span class="efs-chrome__title">Bricks<em>2</em>Etch</span><span class="efs-chrome__ver">v' + esc(D.meta.pluginVersion) + '</span></div>' +
      '<div class="efs-chrome__spacer"></div><div class="efs-chrome__sidewrap"><span class="efs-chrome__lbl">Side</span>' +
      '<div class="efs-seg"><button class="' + (S.side === 'bricks' ? 'is-on' : '') + '" data-act="setside" data-arg="bricks">Bricks</button>' +
      '<button class="' + (S.side === 'etch' ? 'is-on' : '') + '" data-act="setside" data-arg="etch">Etch</button></div></div></header>' +
      '<div class="efs-body" data-density="regular">' + renderSidebar() +
      '<main class="efs-main"><div class="efs-canvas">' + screenFn() + '</div></main></div>' +
      modal + '</div>';
    DS.icons();
    // autoscroll consoles to the bottom
    Array.prototype.forEach.call(ROOT.querySelectorAll('.efs-console[data-autoscroll]'), function (el) { el.scrollTop = el.scrollHeight; });
    reportHeight();
  }

  // side effects when the active screen changes
  function enterScreen(eff) {
    if (eff === S._entered) return;
    S._entered = eff;
    if (eff === 'migrate') {
      if (S.config.exportMode === 'export') { S._exportDone = false; setTimeout(function () { S._exportDone = true; render(); }, 1400); }
      else { setTimeout(function () { run.reset(); run.start(); }, 0); }
    } else if (eff === 'migexport') {
      S._exportDone = false; setTimeout(function () { S._exportDone = true; render(); }, 1400);
    }
  }

  /* ---------------- embed protocol ---------------- */
  function reportHeight() {
    if (!embedded) return;
    var app = ROOT.querySelector('.efs-app');
    var h = Math.ceil(app ? app.offsetHeight : document.documentElement.scrollHeight);
    try { window.parent.postMessage({ type: 'efs-height', height: h }, '*'); } catch (e) {}
  }
  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type === 'efs-goto') {
      if (d.side) S.side = d.side;
      if (typeof d.screen === 'string') { if (d.side === 'etch') S.side = 'etch'; else { S.side = 'bricks'; S.screen = d.screen; } }
      render();
    }
  });

  /* ---------------- events ---------------- */
  function closest(el, sel) { while (el && el !== ROOT) { if (el.matches && el.matches(sel)) return el; el = el.parentNode; } return null; }

  ROOT.addEventListener('click', function (e) {
    var t = closest(e.target, '[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    var arg = t.getAttribute('data-arg');
    switch (act) {
      case 'nav': S.side = 'bricks'; navigate(arg); break;
      case 'navigate': navigate(arg); break;
      case 'setside': setSide(arg); break;
      case 'goNext': goNext(t.getAttribute('data-step'), arg, t.getAttribute('data-status')); break;
      case 'drill': S.drill = arg; S.drillQuery = ''; render(); break;
      case 'closedrill': S.drill = null; render(); break;
      case 'flashfix': flashFix(); break;
      case 'disc': S.disc[arg] = !(S.disc[arg] != null ? S.disc[arg] : false); render(); break;
      case 'exportmode': setConfig({ exportMode: arg }); render(); break;
      case 'pair': conn.start(); break;
      case 'togglePlugin': { var nx = new Set(S.config.selectedPlugins); nx.has(arg) ? nx.delete(arg) : nx.add(arg); setConfig({ selectedPlugins: nx }); render(); break; }
      case 'pushplugins': push.start(Array.from(S.config.selectedPlugins)); break;
      case 'toggleSchema': setConfig({ schema: Object.assign({}, S.config.schema, objSet(arg, !S.config.schema[arg])) }); render(); break;
      case 'tokentab': S.tokenTab = arg; render(); break;
      case 'tokengen': S.tokenGenerated = true; render(); break;
      case 'tokenrecv': startReceive(); break;
      case 'tokenreset': S.recv = -1; render(); break;
      case 'selecttab': S.selectTab = arg; render(); break;
      case 'toggleType': setConfig({ types: Object.assign({}, S.config.types, objSet(arg, !S.config.types[arg])) }); render(); break;
      case 'toggleCf': setConfig({ cf: Object.assign({}, S.config.cf, objSet(arg, !S.config.cf[arg])) }); render(); break;
      case 'mediascope': setConfig({ mediaScope: arg }); render(); break;
      case 'cfgToggle': setConfig(objSet(arg, !S.config[arg])); render(); break;
      case 'cancelrun': run.reset(); navigate('dashboard'); break;
      case 'retry': run.reset(); navigate('preview'); break;
      case 'done': run.reset(); navigate('dashboard'); break;
      case 'copyfail': flashCopy('faildiag'); break;
      case 'copydiag': flashCopy('diag'); break;
      case 'logsrc': S.logSrc = arg; render(); break;
      case 'logquick': S.logQuick = arg; render(); break;
      case 'licactivate': S.licenseBusy = true; render(); setTimeout(function () { S.licenseBusy = false; S.licenseActive = true; render(); }, 1000); break;
      case 'licdeactivate': S.licenseActive = false; render(); break;
      case 'acssstart': acss.start(); break;
      case 'acssreset': acss.reset(); render(); break;
      case 'showflagged': S.flaggedOpen = true; S.flaggedQuery = ''; render(); break;
      case 'closeflagged': S.flaggedOpen = false; render(); break;
      case 'cssoverwrite': S.cssOverwrite = !S.cssOverwrite; S.cssPreview = null; S.cssNotice = null; render(); break;
      case 'csspreview': doCssPreview(); break;
      case 'cssimport': doCssImport(); break;
      default: break;
    }
  });

  // close modal when the overlay backdrop itself is clicked (not the inner panel)
  ROOT.addEventListener('click', function (e) {
    if (e.target.classList && e.target.classList.contains('efs-modal-ov')) {
      if (S.drill) { S.drill = null; render(); }
      else if (S.flaggedOpen) { S.flaggedOpen = false; render(); }
    }
  });

  // text inputs: store live value without re-render (caret stays put)
  ROOT.addEventListener('input', function (e) {
    var m = e.target.getAttribute && e.target.getAttribute('data-model');
    if (!m) return;
    if (m === 'drillQuery') { S.drillQuery = e.target.value; refreshModalBody('drill'); return; }
    if (m === 'flaggedQuery') { S.flaggedQuery = e.target.value; refreshModalBody('flagged'); return; }
    S[m] = e.target.value;
    if (m === 'cssText') { S.cssPreview = null; S.cssNotice = null; }
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (S.drill) { S.drill = null; render(); } else if (S.flaggedOpen) { S.flaggedOpen = false; render(); } }
  });

  /* ---------------- helpers ---------------- */
  function objSet(k, v) { var o = {}; o[k] = v; return o; }

  // Re-render only a modal's result body so the search field keeps focus.
  function refreshModalBody(which) {
    var body = ROOT.querySelector('.efs-modal__body');
    if (!body) return;
    if (which === 'drill') {
      var cat = S.drill, data = D.drill[cat], iconFor = cat === 'templates' ? 'layout-template' : cat === 'fields' ? 'puzzle' : 'file-text';
      var ql = S.drillQuery.trim().toLowerCase();
      body.innerHTML = data.groups.map(function (g) {
        var items = ql ? g.items.filter(function (it) { return it.toLowerCase().indexOf(ql) > -1; }) : g.items;
        if (ql && items.length === 0) return '';
        var remaining = g.count - g.items.length;
        return '<div' + (g.excluded ? ' class="efs-modal__excluded"' : '') + '><div class="efs-modal__group-h"><span class="efs-modal__group-name">' + esc(g.label) + '</span>' + DS.badge({ tone: g.excluded ? 'neutral' : 'etch', size: 'sm', text: g.excluded ? 'excluded' : g.type }) + '<span class="spacer"></span><span class="efs-modal__group-count">' + g.count + ' ' + (cat === 'fields' ? 'fields' : 'items') + '</span></div>' +
          items.map(function (it) { return '<div class="efs-mitem"><span class="efs-mitem__icn">' + I(iconFor) + '</span><span class="efs-mitem__name">' + esc(it) + '</span><span class="efs-mitem__type">' + (g.excluded ? '— skipped' : '→ etch') + '</span></div>'; }).join('') +
          (!ql && remaining > 0 ? '<div class="efs-modal__more">+ ' + remaining + ' more ' + esc(g.label.toLowerCase()) + '…</div>' : '') + '</div>';
      }).join('');
    } else {
      var items2 = D.acss.flaggedItems, ql2 = S.flaggedQuery.trim().toLowerCase();
      body.innerHTML = [{ label: 'Bricks elements', kind: 'post', icon: 'file-text' }, { label: 'Global classes', kind: 'class', icon: 'braces' }].map(function (g) {
        var rows = items2.filter(function (it) { return it.kind === g.kind && (!ql2 || (it.ref + it.path + it.before + it.reason).toLowerCase().indexOf(ql2) > -1); });
        if (rows.length === 0) return '';
        return '<div><div class="efs-modal__group-h"><span class="efs-modal__group-name">' + esc(g.label) + '</span>' + DS.badge({ tone: 'warning', size: 'sm', text: rows.length + ' flagged' }) + '</div>' +
          rows.map(function (it) { return '<div class="efs-flag"><div class="efs-flag__top"><span class="efs-flag__icn">' + I(g.icon) + '</span><span class="efs-flag__ref">' + esc(it.ref) + '</span><span class="efs-flag__path">' + esc(it.path) + '</span></div><div class="efs-flag__diff"><code class="efs-flag__before">' + esc(it.before) + '</code>' + I('arrow-right') + '<code class="efs-flag__after">' + esc(it.after) + '</code></div><div class="efs-flag__reason">' + esc(it.reason) + '</div></div>'; }).join('') + '</div>';
      }).join('');
    }
    DS.icons();
  }

  function flashFix() {
    var el = ROOT.querySelector('.efs-fixcard');
    if (!el) return;
    el.style.transition = 'box-shadow .3s'; el.style.boxShadow = '0 0 0 2px var(--warning)';
    setTimeout(function () { el.style.boxShadow = ''; }, 1200);
    el.scrollIntoView({ block: 'nearest' });
  }
  function flashCopy(key) { S.copied[key] = true; render(); setTimeout(function () { S.copied[key] = false; render(); }, 1600); }

  var recvTimer = null;
  function startReceive() {
    if (recvTimer) clearInterval(recvTimer);
    S.recv = 0; render();
    recvTimer = setInterval(function () {
      if (S.recv >= 100) { clearInterval(recvTimer); S.recv = 100; render(); return; }
      S.recv = Math.min(100, S.recv + 7); render();
    }, 240);
  }

  function doCssPreview() {
    var css = (S.cssText != null ? S.cssText : C2E_SAMPLE);
    if (!css.trim()) { S.cssNotice = { type: 'info', msg: 'Please paste some CSS first.' }; render(); return; }
    S.cssBusy = 'preview'; S.cssNotice = null; render();
    setTimeout(function () { S.cssPreview = cssAnalyze(); S.cssBusy = ''; render(); }, 450);
  }
  function doCssImport() {
    var css = (S.cssText != null ? S.cssText : C2E_SAMPLE);
    if (!css.trim()) { S.cssNotice = { type: 'info', msg: 'Please paste some CSS first.' }; render(); return; }
    S.cssBusy = 'import'; render();
    setTimeout(function () {
      var d = cssAnalyze();
      if (!d) { S.cssNotice = { type: 'error', msg: 'Could not parse the CSS — check for syntax errors.' }; S.cssBusy = ''; render(); return; }
      var msg = d.imported + ' style(s) imported successfully.';
      if (d.overwritten) msg += ' ' + d.overwritten + ' existing style(s) overwritten.';
      if (d.skipped) msg += ' ' + d.skipped + ' skipped (already existed).';
      if (d.keyframes) msg += ' @keyframes added to global stylesheet.';
      S.cssNotice = { type: 'success', msg: msg }; S.cssPreview = d; S.cssBusy = ''; render();
    }, 750);
  }

  /* ---------------- boot ---------------- */
  render();
  try { if (embedded) window.parent.postMessage({ type: 'efs-ready' }, '*'); } catch (e) {}
})();
