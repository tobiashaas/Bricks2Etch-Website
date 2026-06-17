/* global React */
/* Bricks2Etch plugin redesign — simulation engines + shared render helpers */
const { ProgressBar: EG_Progress } = window.Bricks2EtchDesignSystem_22a2a0;
const EG = window.EFS;
const RUN_SPEED = { calm: 760, normal: 480, fast: 260 };
const PHASE_N = EG.phases.length; // 10

/* ---- migration run engine ---- */
function useMigrationRun(speed) {
  const [status, setStatus] = React.useState('idle'); // idle|running|done
  const [phase, setPhase] = React.useState(-1);
  const [lines, setLines] = React.useState([]);
  const timer = React.useRef(null);
  const delay = RUN_SPEED[speed] || RUN_SPEED.normal;
  const pct = status === 'done' ? 100 : phase < 0 ? 0 : Math.min(100, Math.round((phase / PHASE_N) * 100));

  const reset = React.useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setStatus('idle'); setPhase(-1); setLines([]);
  }, []);
  const start = React.useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setStatus('running'); setLines([]); setPhase(0);
    let i = 0;
    const tick = () => {
      if (i >= EG.runLog.length) { setStatus('done'); setPhase(PHASE_N); return; }
      const e = EG.runLog[i];
      setLines((p) => [...p, e]); setPhase(e.phase); i += 1;
      timer.current = setTimeout(tick, delay);
    };
    timer.current = setTimeout(tick, 300);
  }, [delay]);
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return { status, phase, pct, lines, start, reset };
}

/* ---- connection-check engine (step 1) ---- */
const CHECK_SEQ = ['format', 'reach', 'token', 'plugin', 'php'];
function useConnectionCheck() {
  const [state, setState] = React.useState({}); // id -> 'pass'|'fail'|'pending'
  const [phase, setPhase] = React.useState('idle'); // idle|checking|done
  const timer = React.useRef(null);
  const run = React.useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setPhase('checking');
    const init = {}; CHECK_SEQ.forEach((id) => { init[id] = 'pending'; });
    setState(init);
    let i = 0;
    const tick = () => {
      const id = CHECK_SEQ[i];
      setState((s) => ({ ...s, [id]: id === 'php' ? 'pass' : 'pass' }));
      i += 1;
      if (i >= CHECK_SEQ.length) { setPhase('done'); return; }
      timer.current = setTimeout(tick, 520);
    };
    timer.current = setTimeout(tick, 450);
  }, []);
  const reset = React.useCallback(() => { if (timer.current) clearTimeout(timer.current); setState({}); setPhase('idle'); }, []);
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return { state, phase, run, reset };
}

/* ---- plugin push engine (step 2) ---- */
function usePluginPush() {
  const [rowState, setRowState] = React.useState({}); // slug -> {tone,msg}
  const [phase, setPhase] = React.useState('idle'); // idle|pushing|done
  const timer = React.useRef(null);
  const run = React.useCallback((selectedSlugs) => {
    if (timer.current) clearTimeout(timer.current);
    setPhase('pushing');
    const init = {}; selectedSlugs.forEach((s) => { init[s] = { tone: 'pending', msg: 'Queued' }; });
    setRowState(init);
    let i = 0;
    const finalFor = (slug) => {
      const p = EG.plugins.find((x) => x.slug === slug);
      if (p?.target === 'match') return { tone: 'ok', msg: 'Already active' };
      if (p?.target === 'inactive') return { tone: 'ok', msg: 'Activated' };
      if (p?.target === 'version_drift') return { tone: 'ok', msg: 'Updated' };
      return { tone: 'ok', msg: 'Installed & activated' };
    };
    const tick = () => {
      if (i >= selectedSlugs.length) { setPhase('done'); return; }
      const slug = selectedSlugs[i];
      setRowState((r) => ({ ...r, [slug]: { tone: 'running', msg: 'Pushing…' } }));
      timer.current = setTimeout(() => {
        setRowState((r) => ({ ...r, [slug]: finalFor(slug) }));
        i += 1; timer.current = setTimeout(tick, 260);
      }, 520);
    };
    timer.current = setTimeout(tick, 250);
  }, []);
  const reset = React.useCallback(() => { if (timer.current) clearTimeout(timer.current); setRowState({}); setPhase('idle'); }, []);
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return { rowState, phase, run, reset };
}

/* ---- shared render helpers ---- */
// Render lucide icons as opaque innerHTML inside a wrapper span React fully owns.
// This avoids the removeChild crash that happens when lucide.createIcons() replaces
// a React-managed <i> with an <svg> and React later tries to reconcile that node.
const ic = (n, cls) => <span className={'efs-i' + (cls ? ' ' + cls : '')} dangerouslySetInnerHTML={{ __html: `<i data-lucide="${n}"></i>` }} />;

function Heading({ title, sub, pill }) {
  return (
    <div className="efs-head">
      <div className="efs-head__logo"><img src="assets/etch-icon.svg" alt="" /></div>
      <div className="efs-head__meta">
        <div className="efs-head__title">{title}</div>
        <div className="efs-head__sub">{sub}</div>
      </div>
      <div className="efs-head__pill"><span className="dot" />{pill}</div>
    </div>
  );
}

function Console({ lines, empty }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
    window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
  }, [lines]);
  return (
    <div className="efs-console" data-theme="dark" ref={ref}>
      {(!lines || lines.length === 0)
        ? <div className="efs-console__line" style={{ color: 'var(--text-subtle)' }}>{empty || 'Log output will appear here…'}</div>
        : lines.map((l, i) => (
          <div className="efs-console__line" key={i}>
            <span className="t">{l.t}</span>
            <span className={`g ${l.s}`}>{l.s === 'ok' || l.s === 'done' ? '✓' : l.s === 'warn' ? '!' : '→'}</span>
            <span className="m">{l.m}</span>
          </div>
        ))}
    </div>
  );
}

function PhaseGrid({ status, phase }) {
  const st = (i) => {
    if (status === 'done') return 'done';
    if (status !== 'running') return 'idle';
    if (i < phase) return 'done';
    if (i === phase) return 'active';
    return 'idle';
  };
  return (
    <div className="efs-phasegrid">
      {EG.phases.map((p, i) => {
        const s = st(i);
        return (
          <div key={p.key} className={`efs-phasecard${s === 'done' ? ' efs-phasecard--done' : s === 'active' ? ' efs-phasecard--active' : ''}`}>
            <span className="efs-phasecard__icn">{s === 'done' ? ic('circle-check') : s === 'active' ? ic('loader-circle', 'spin') : ic('circle')}</span>
            <span>
              <span className="efs-phasecard__label" style={{ display: 'block' }}>{p.label}</span>
              <span className="efs-phasecard__detail">{p.detail}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ---- CSS converter run engine (ACSS 3 → 4) ---- */
function useAcssRun(speed) {
  const A2 = EG.acss;
  const [status, setStatus] = React.useState('idle'); // idle|running|done
  const [steps, setSteps] = React.useState({ step1: 'pending', step2: 'pending', step3: 'pending' });
  const [prog, setProg] = React.useState({ processed: 0, total: 0 });
  const [lines, setLines] = React.useState([]);
  const [flaggedShown, setFlaggedShown] = React.useState(false);
  const timers = React.useRef([]);
  const delay = (RUN_SPEED[speed] || RUN_SPEED.normal);

  const reset = React.useCallback(() => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setStatus('idle'); setSteps({ step1: 'pending', step2: 'pending', step3: 'pending' });
    setProg({ processed: 0, total: 0 }); setLines([]); setFlaggedShown(false);
  }, []);

  const start = React.useCallback(() => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setStatus('running'); setLines([]); setFlaggedShown(false);
    setSteps({ step1: 'pending', step2: 'pending', step3: 'pending' });
    setProg({ processed: 0, total: 0 });
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    const log = (s, m) => setLines((p) => [...p, { t: time(), s, m }]);
    let clock = 0;
    const step = delay;

    // Step 1
    clock += 300; at(clock, () => setSteps((s) => ({ ...s, step1: 'running' })));
    clock += step; at(clock, () => { setSteps((s) => ({ ...s, step1: 'done' })); log('ok', 'ACSS settings migrated to v4 schema — 42 variables remapped'); });

    // Step 2 — batched scan with animated progress
    clock += 300; at(clock, () => setSteps((s) => ({ ...s, step2: 'running' })));
    const total = A2.postsTotal;
    const batches = 6;
    for (let b = 1; b <= batches; b++) {
      clock += Math.round(step * 0.55);
      const processed = Math.round((total / batches) * b);
      at(clock, () => setProg({ processed, total }));
    }
    clock += 200; at(clock, () => {
      setSteps((s) => ({ ...s, step2: 'done' }));
      log('warn', `${total} posts scanned — ${A2.converted} conversions, ${A2.flagged} flagged for manual review`);
      log('ok', 'Post #2 [_bricks_page_content]: 12 converted — var(--space-m) → var(--space-m)');
      log('ok', 'Post #7 [_bricks_page_content]: 9 converted — var(--h1) → var(--text-h1)');
    });

    // Step 3 — global classes
    clock += 300; at(clock, () => setSteps((s) => ({ ...s, step3: 'running' })));
    clock += step; at(clock, () => {
      setSteps((s) => ({ ...s, step3: 'done' }));
      log('warn', `bricks_global_classes: ${A2.classesUpdated} class names updated — ${A2.classConversions} value conversions, ${A2.classFlagged} flagged`);
    });

    // Done
    clock += 400; at(clock, () => { setStatus('done'); setFlaggedShown(true); log('done', 'Migration complete — regenerate ACSS CSS to apply.'); });
  }, [delay, A2]);

  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return { status, steps, prog, lines, flaggedShown, start, reset };
}
function time() { const d = new Date(); return d.toTimeString().slice(0, 8); }

Object.assign(window, { useMigrationRun, useConnectionCheck, usePluginPush, useAcssRun, Heading, Console, PhaseGrid, efsIc: ic });
