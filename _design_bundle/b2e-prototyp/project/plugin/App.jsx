/* global React, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor,
   useMigrationRun, useConnectionCheck, usePluginPush, efsIc,
   ScreenDashboard, ScreenConnect, ScreenPlugins, ScreenSchema, ScreenToken,
   ScreenSelect, ScreenPreview, ScreenMigrate, ScreenPost, ScreenLogs */
/* Bricks2Etch plugin redesign — app shell */
const { PairBadge: SH_Pair, ProgressBar: SH_Prog, Badge: SH_Badge } = window.Bricks2EtchDesignSystem_22a2a0;
const D = window.EFS;
const ix = window.efsIc;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "workbench",
  "accent": "#69E7E0",
  "density": "regular",
  "runSpeed": "normal",
  "builder": "both",
  "outcome": "success"
}/*EDITMODE-END*/;

const WIZARD_ORDER = ['connect', 'plugins', 'schema', 'select', 'preview', 'migrate'];
const SCREEN_TO_STEP = { connect: 'connection', plugins: 'plugins', schema: 'schema', select: 'select', preview: 'preview' };
const BRICKS_NAV = [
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
const TOOLS_NAV = [
  { screen: 'cssetch', label: 'CSS → Etch', icon: 'file-code' },
  { screen: 'converter', label: 'ACSS 3 → 4 Converter', icon: 'wand-sparkles' },
];
const STATES_NAV = [
  { screen: 'migfail', label: 'Migration failed', icon: 'circle-x' },
  { screen: 'migexport', label: 'Export (ZIP)', icon: 'file-archive' },
  { screen: 'nobuilder', label: 'No builder active', icon: 'plug-zap' },
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [side, setSide] = React.useState('bricks'); // bricks | etch
  const [screen, setScreen] = React.useState('dashboard');

  const [config, setConfigState] = React.useState(() => ({
    exportMode: 'live',
    selectedPlugins: new Set(D.plugins.filter((p) => !p.locked && p.target !== 'match').map((p) => p.slug)),
    schema: { cpt: true, acf: true, mb: true },
    types: { page: true, post: true, project: true, team: true, landing_old: false },
    includeIndex: true, mediaScope: 'used_only', restrictCss: true,
    includeFonts: true, includeForms: true, includeAcss: true,
    cf: { 'project-details': true, 'hero-options': true, 'team-meta': true, 'seo-overrides': false },
    sessionSteps: { connection: null, plugins: null, schema: null, select: null, preview: null },
  }));
  const setConfig = (patch) => setConfigState((c) => ({ ...c, ...patch }));

  const run = useMigrationRun(t.runSpeed);
  const conn = useConnectionCheck();
  const push = usePluginPush();
  const acss = useAcssRun(t.runSpeed);

  const markDone = (stepKey, status = 'done') => setConfigState((c) => ({ ...c, sessionSteps: { ...c.sessionSteps, [stepKey]: status } }));

  const stepResolved = (idx) => {
    for (let i = 0; i < idx; i++) {
      const sk = SCREEN_TO_STEP[WIZARD_ORDER[i]];
      if (sk && config.sessionSteps[sk] == null) return false;
    }
    return true;
  };
  const isLocked = (scr) => { const idx = WIZARD_ORDER.indexOf(scr); return idx > 0 && !stepResolved(idx); };
  // Navigation is unlocked for review/handoff so every screen is one click away.
  // (In production the wizard steps unlock progressively — see isLocked.)
  const navigate = (scr) => { setScreen(scr); };
  // Forward step transition: resolve the step AND move on in one go, bypassing the
  // lock check (which would otherwise read the not-yet-committed sessionSteps state).
  const goNext = (stepKey, toScreen, status = 'done') => {
    setConfigState((c) => ({ ...c, sessionSteps: { ...c.sessionSteps, [stepKey]: status } }));
    setScreen(toScreen);
  };

  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [screen, side, t.direction]);

  // Embed control: let a parent page drive the workflow (marketing "how it works").
  const embedded = React.useRef(typeof window !== 'undefined' && window.parent !== window).current;
  React.useEffect(() => {
    const onMsg = (e) => {
      const d = e.data || {};
      if (d.type === 'efs-goto') {
        if (d.side) setSide(d.side);
        if (typeof d.screen === 'string') { if (d.side === 'etch') setSide('etch'); else { setSide('bricks'); setScreen(d.screen); } }
      }
    };
    window.addEventListener('message', onMsg);
    try { window.parent !== window && window.parent.postMessage({ type: 'efs-ready' }, '*'); } catch (err) {}
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // When embedded, report natural content height so the host frame fits each
  // screen exactly — no internal scrolling.
  React.useEffect(() => {
    if (!embedded) return undefined;
    const report = () => {
      const app = document.querySelector('.efs-app');
      const h = Math.ceil(app ? app.offsetHeight : document.documentElement.scrollHeight);
      try { window.parent.postMessage({ type: 'efs-height', height: h }, '*'); } catch (err) {}
    };
    report();
    const id = setTimeout(report, 260);
    const ro = new ResizeObserver(report);
    const app = document.querySelector('.efs-app');
    ro.observe(app || document.documentElement);
    return () => { clearTimeout(id); ro.disconnect(); };
  });

  const ctx = { config, setConfig, navigate, markDone, goNext, run, conn, push, acss, outcome: t.outcome };

  const screens = {
    dashboard: ScreenDashboard, connect: ScreenConnect, plugins: ScreenPlugins, schema: ScreenSchema,
    select: ScreenSelect, preview: ScreenPreview, migrate: ScreenMigrate, post: ScreenPost, logs: ScreenLogs, token: ScreenToken,
    license: ScreenLicense, converter: ScreenConverter, cssetch: ScreenCssToEtch,
    diagnostics: ScreenDiagnostics,
    migfail: MigrateFailure, migexport: MigrateExport, nobuilder: ScreenNoBuilder,
  };
  const effScreen = side === 'etch' ? 'token' : (t.builder === 'none' ? 'nobuilder' : screen);
  const Active = t.builder === 'none' && side !== 'etch' ? ScreenNoBuilder : (screens[effScreen] || ScreenDashboard);

  // sidebar
  const sidebar = (
    <nav className="efs-side">
      <div className="efs-side__group">Etch side</div>
      <button className={`efs-side__btn${side === 'etch' ? ' is-active' : ''}`} onClick={() => { setSide('etch'); }}>
        {ix('key-round')}<span>Token Generator</span>
      </button>
      <div className="efs-side__group">Bricks side</div>
      {BRICKS_NAV.map((n) => {
        const active = side === 'bricks' && effScreen === n.screen;
        const stepKey = SCREEN_TO_STEP[n.screen];
        const done = stepKey && config.sessionSteps[stepKey] != null;
        return (
          <button key={n.screen}
            className={`efs-side__btn${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
            onClick={() => { setSide('bricks'); navigate(n.screen); }}>
            {n.num ? <span className="efs-side__num">{n.num}</span> : ix(n.icon)}
            <span>{n.label}</span>
            {done && !active ? <span className="efs-side__check" style={{ marginLeft: 'auto' }}>{ix('check')}</span> : null}
          </button>
        );
      })}
      <div className="efs-side__group">Tools</div>
      {TOOLS_NAV.map((n) => {
        const active = effScreen === n.screen;
        return (
          <button key={n.screen} className={`efs-side__btn${active ? ' is-active' : ''}`}
            onClick={() => { setSide('bricks'); navigate(n.screen); }}>
            {ix(n.icon)}<span>{n.label}</span>
          </button>
        );
      })}
      <div className="efs-side__group">States</div>
      {STATES_NAV.map((n) => {
        const active = side === 'bricks' && effScreen === n.screen;
        return (
          <button key={n.screen} className={`efs-side__btn${active ? ' is-active' : ''}`}
            onClick={() => { setSide('bricks'); navigate(n.screen); }}>
            {ix(n.icon)}<span>{n.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className={`efs-app${embedded ? ' efs-app--embedded' : ''}`} data-accent="1" data-direction="workbench" style={{ '--b2e-accent': t.accent }}>
      <header className="efs-chrome">
        <div className="efs-chrome__brand">
          <img src="assets/etch-icon.svg" alt="" />
          <span className="efs-chrome__title">Bricks<em>2</em>Etch</span>
          <span className="efs-chrome__ver">v{D.meta.pluginVersion}</span>
        </div>
        <div className="efs-chrome__spacer" />
        <div className="efs-chrome__sidewrap">
          <span className="efs-chrome__lbl">Side</span>
          <div className="efs-seg">
            <button className={side === 'bricks' ? 'is-on' : ''} onClick={() => { setSide('bricks'); }}>Bricks</button>
            <button className={side === 'etch' ? 'is-on' : ''} onClick={() => setSide('etch')}>Etch</button>
          </div>
        </div>
      </header>

      <div className="efs-body" data-density={t.density}>
        {sidebar}
        <main className="efs-main">
          <div className="efs-canvas">
            <Active ctx={ctx} key={effScreen} />
          </div>
        </main>
      </div>

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakColor label="Accent" value={t.accent} options={['#69E7E0', '#5BD0F5', '#7CE3A8', '#E6B54A']} onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="Layout & motion" />
        <TweakRadio label="Density" value={t.density}
          options={[{ value: 'compact', label: 'Compact' }, { value: 'regular', label: 'Regular' }, { value: 'comfy', label: 'Comfy' }]}
          onChange={(v) => setTweak('density', v)} />
        <TweakRadio label="Run speed" value={t.runSpeed}
          options={[{ value: 'calm', label: 'Calm' }, { value: 'normal', label: 'Normal' }, { value: 'fast', label: 'Fast' }]}
          onChange={(v) => setTweak('runSpeed', v)} />
        <TweakSection label="Scenarios (handoff)" />
        <TweakRadio label="Builder context" value={t.builder}
          options={[{ value: 'both', label: 'Bricks + Etch' }, { value: 'none', label: 'None' }]}
          onChange={(v) => setTweak('builder', v)} />
        <TweakRadio label="Migration outcome" value={t.outcome}
          options={[{ value: 'success', label: 'Success' }, { value: 'failure', label: 'Failure' }]}
          onChange={(v) => setTweak('outcome', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
setTimeout(() => window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }), 120);
