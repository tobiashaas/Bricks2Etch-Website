/* global React, Heading, Console, Foot, efsIc */
/* Bricks2Etch — screens C: License + CSS Converter (ACSS 3 → 4) */
const DS_C = window.Bricks2EtchDesignSystem_22a2a0;
const { Button: Cbtn, Input: Cin, Badge: Cbd, Callout: Cco, Switch: Csw } = DS_C;
const C = window.EFS;
const ci = window.efsIc;

/* ============ LICENSE ============ */
function ScreenLicense({ ctx }) {
  const L = C.license;
  const [active, setActive] = React.useState(L.status === 'active');
  const [key, setKey] = React.useState(L.key);
  const [busy, setBusy] = React.useState(false);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [active, busy]);
  const mask = (k) => k.slice(0, 8) + '••••••••' + k.slice(-4);

  const activate = () => { setBusy(true); setTimeout(() => { setBusy(false); setActive(true); }, 1000); };

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="License" sub={`v${C.meta.pluginVersion} · ${active ? 'License active' : 'License required'}`} pill={active ? 'License active' : 'License required'} />

        {active ? (
          <React.Fragment>
            <div className="efs-lic">
              <div className="efs-lic__head">
                <span className="efs-lic__icn">{ci('badge-check')}</span>
                <span className="efs-lic__meta">
                  <span className="efs-lic__plan">{L.plan}</span>
                  <span className="efs-lic__sites">{L.sites}</span>
                </span>
                <Cbd tone="success" dot>Active</Cbd>
              </div>
              <div className="efs-lic__rows">
                <div className="efs-lic__row"><span className="k">License key</span><span className="v" style={{ fontFamily: 'var(--font-mono)' }}>{mask(key)}</span></div>
                <div className="efs-lic__row"><span className="k">Activated</span><span className="v">{L.activatedOn}</span></div>
              </div>
            </div>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <p className="efs-card__desc">A valid license is required to run migrations. Enter your key below — once active, this page loads the migration dashboard automatically.</p>
            <div>
              <p className="efs-field-label" style={{ marginBottom: 6 }}>License key</p>
              <div className="efs-urlwrap">
                <Cin className="efs-input" mono value={key} onChange={(e) => setKey(e.target.value)} iconLeft={ci('key-round')} placeholder="b2e_xxxxxxxxxxxx" />
                <Cbtn iconLeft={busy ? ci('loader-circle', 'spin') : ci('badge-check')} disabled={busy} onClick={activate}>{busy ? 'Activating…' : 'Activate license'}</Cbtn>
              </div>
            </div>
            <Cco tone="warning" title="Migrations are gated">Without an active license the wizard stays read-only. You can still pair and explore, but the run is blocked at start.</Cco>
          </React.Fragment>
        )}
      </div>
      <Foot>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Manage billing & sites in your Bricks2Etch account</span>
        <span className="spacer" />
        {active
          ? <Cbtn variant="ghost" iconLeft={ci('power')} onClick={() => setActive(false)}>Deactivate</Cbtn>
          : null}
        <Cbtn variant="secondary" iconRight={ci('external-link')}>Open account</Cbtn>
      </Foot>
    </div>
  );
}

/* ============ CSS CONVERTER (ACSS 3 → 4) ============ */
function FlaggedModal({ onClose }) {
  const items = C.acss.flaggedItems;
  const [q, setQ] = React.useState('');
  React.useEffect(() => {
    window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [q]);
  const ql = q.trim().toLowerCase();
  const groups = [
    { label: 'Bricks elements', kind: 'post', icon: 'file-text' },
    { label: 'Global classes', kind: 'class', icon: 'braces' },
  ];
  return ReactDOM.createPortal((
    <div className="efs-modal-ov" onClick={onClose}>
      <div className="efs-modal" onClick={(e) => e.stopPropagation()}>
        <div className="efs-modal__head">
          <div className="efs-modal__top">
            <span className="efs-modal__title">Flagged for manual review</span>
            <span className="efs-modal__count">{items.length} items</span>
            <DS_C.IconButton label="Close" variant="plain" onClick={onClose}><i data-lucide="x" /></DS_C.IconButton>
          </div>
          <span className="efs-modal__lead">These ACSS3 patterns can’t be rewritten safely without context, so they were left untouched and flagged. Review each on the Etch/Bricks side before regenerating CSS.</span>
        </div>
        <div className="efs-modal__search">
          <div className="efs-modal__searchbox">
            {ci('search')}
            <input type="text" placeholder="Search flagged…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="efs-modal__body">
          {groups.map((g) => {
            const rows = items.filter((it) => it.kind === g.kind && (!ql || (it.ref + it.path + it.before + it.reason).toLowerCase().includes(ql)));
            if (rows.length === 0) return null;
            return (
              <div key={g.kind}>
                <div className="efs-modal__group-h">
                  <span className="efs-modal__group-name">{g.label}</span>
                  <Cbd tone="warning" size="sm">{rows.length} flagged</Cbd>
                </div>
                {rows.map((it, idx) => (
                  <div className="efs-flag" key={idx}>
                    <div className="efs-flag__top">
                      <span className="efs-flag__icn">{ci(g.icon)}</span>
                      <span className="efs-flag__ref">{it.ref}</span>
                      <span className="efs-flag__path">{it.path}</span>
                    </div>
                    <div className="efs-flag__diff">
                      <code className="efs-flag__before">{it.before}</code>
                      {ci('arrow-right')}
                      <code className="efs-flag__after">{it.after}</code>
                    </div>
                    <div className="efs-flag__reason">{it.reason}</div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <div className="efs-modal__foot">
          <span className="efs-modal__legend">{ci('info')}Nothing here was changed automatically</span>
          <span className="spacer" />
          <Cbtn size="sm" variant="secondary" onClick={onClose}>Close</Cbtn>
        </div>
      </div>
    </div>
  ), document.getElementById('app'));
}

function ScreenConverter({ ctx }) {
  const run = ctx.acss;
  const [showFlagged, setShowFlagged] = React.useState(false);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [run.status, run.steps, run.prog]);
  const A = C.acss;
  const stepIcon = (st) => st === 'done' ? ci('circle-check') : st === 'running' ? ci('loader-circle', 'spin') : st === 'error' ? ci('circle-x') : ci('circle');
  const totalFlagged = A.flagged + A.classFlagged;

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="ACSS 3 → 4 Converter" sub="Tools · Automatic.css migration" pill="ACSS 4 active" />
        <p className="efs-card__desc">Convert legacy Automatic.css v2/v3 data to the ACSS 4 format on this Bricks site — settings, element CSS tokens, and global classes. Patterns that can’t be migrated safely are flagged instead of rewritten blindly.</p>

        <Cco tone="warning" title="Create a database backup before starting">This updates WordPress options and post meta in place. Some changes can’t be undone without a restore.</Cco>

        <div className="efs-detected">
          <span className="efs-detected__item">{ci('palette')}ACSS <strong>{A.acssVersion}</strong></span>
          <span className="efs-detected__sep" />
          <span className="efs-detected__item">{ci('layout-template')}Bricks <strong>{A.bricksVersion}</strong></span>
        </div>

        <div className="efs-csteps">
          {A.steps.map((s, idx) => {
            const st = run.steps[s.id];
            const isStep2 = s.id === 'step2';
            return (
              <div key={s.id} className={`efs-cstep efs-cstep--${st}`}>
                <span className="efs-cstep__icn">{stepIcon(st)}</span>
                <span className="efs-cstep__num">{idx + 1}</span>
                <span className="efs-cstep__meta">
                  <span className="efs-cstep__label">{s.label}</span>
                  <span className="efs-cstep__detail">{s.detail}</span>
                </span>
                {isStep2 && run.prog.total > 0 && <span className="efs-cstep__prog">{run.prog.processed} / {run.prog.total}</span>}
                {st === 'done' && !isStep2 && <span className="efs-cstep__done">done</span>}
              </div>
            );
          })}
        </div>

        {run.status !== 'idle' && <Console lines={run.lines} empty="Conversion log will appear here…" />}

        {run.flaggedShown && totalFlagged > 0 && (
          <div className="efs-flagbar">
            <span className="efs-flagbar__icn">{ci('flag')}</span>
            <span className="efs-flagbar__txt"><strong>{totalFlagged} conversions flagged</strong> for manual review — nothing was changed automatically.</span>
            <Cbtn size="sm" variant="secondary" iconRight={ci('arrow-right')} onClick={() => setShowFlagged(true)}>View flagged</Cbtn>
          </div>
        )}
      </div>
      <Foot>
        {run.status === 'done'
          ? <Cbtn variant="ghost" iconLeft={ci('rotate-cw')} onClick={run.reset}>Run again</Cbtn>
          : <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Runs three steps in order · safe to re-run</span>}
        <span className="spacer" />
        {run.status === 'done'
          ? <Cbtn iconRight={ci('external-link')}>Regenerate ACSS CSS</Cbtn>
          : <Cbtn size="lg" iconLeft={ci(run.status === 'running' ? 'loader-circle' : 'play', run.status === 'running' ? 'spin' : '')} disabled={run.status === 'running'} onClick={run.start}>{run.status === 'running' ? 'Converting…' : 'Start migration'}</Cbtn>}
      </Foot>
      {showFlagged && <FlaggedModal onClose={() => setShowFlagged(false)} />}
    </div>
  );
}

/* ============ CSS → ETCH (paste-and-import tool) ============ */
const C2E_EXISTING = new Set(['.btn', 'h1', '.card', '.section', 'body', '.container', '.btn--primary']);
const C2E_SAMPLE = `.hero__title {
  font-size: clamp(2rem, 5vw, 4rem);
  letter-spacing: -0.02em;
  color: var(--text-strong);
}

.feature-card {
  display: grid;
  gap: 16px;
  padding: 24px;
}

.btn {
  padding: 12px 22px;
  border-radius: 8px;
}

h1 { line-height: 1.05; }

@media (max-width: 768px) {
  .hero__title { font-size: 2rem; }
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}`;

function parseCss(css) {
  let rules;
  try { const s = new CSSStyleSheet(); s.replaceSync(css); rules = s.cssRules; }
  catch (e) { return null; }
  const selectors = []; let keyframes = false; let media = false;
  const collect = (list) => {
    for (const r of list) {
      if (r instanceof CSSStyleRule) { r.selectorText.split(',').forEach((sel) => selectors.push(sel.trim())); }
      else if (r instanceof CSSMediaRule) { media = true; collect(r.cssRules); }
      else if (r instanceof CSSKeyframesRule) { keyframes = true; }
    }
  };
  collect(rules);
  return { selectors: [...new Set(selectors.filter(Boolean))], keyframes, media };
}

function ScreenCssToEtch() {
  const [css, setCss] = React.useState(C2E_SAMPLE);
  const [overwrite, setOverwrite] = React.useState(false);
  const [preview, setPreview] = React.useState(null);
  const [notice, setNotice] = React.useState(null);
  const [busy, setBusy] = React.useState('');
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [preview, notice, busy]);

  const analyze = () => {
    const parsed = parseCss(css);
    if (!parsed) return null;
    const existing = parsed.selectors.filter((s) => C2E_EXISTING.has(s));
    const fresh = parsed.selectors.filter((s) => !C2E_EXISTING.has(s));
    return {
      imported: fresh.length,
      overwritten: overwrite ? existing.length : 0,
      skipped: overwrite ? 0 : existing.length,
      keyframes: parsed.keyframes, media: parsed.media,
      imported_selectors: fresh,
      overwritten_selectors: overwrite ? existing : [],
      skipped_selectors: overwrite ? [] : existing,
    };
  };
  const reset = () => { setPreview(null); setNotice(null); };
  const doPreview = () => {
    if (!css.trim()) { setNotice({ type: 'info', msg: 'Please paste some CSS first.' }); return; }
    setBusy('preview'); setNotice(null);
    setTimeout(() => { setPreview(analyze()); setBusy(''); }, 450);
  };
  const doImport = () => {
    if (!css.trim()) { setNotice({ type: 'info', msg: 'Please paste some CSS first.' }); return; }
    setBusy('import');
    setTimeout(() => {
      const d = analyze();
      if (!d) { setNotice({ type: 'error', msg: 'Could not parse the CSS — check for syntax errors.' }); setBusy(''); return; }
      let msg = `${d.imported} style(s) imported successfully.`;
      if (d.overwritten) msg += ` ${d.overwritten} existing style(s) overwritten.`;
      if (d.skipped) msg += ` ${d.skipped} skipped (already existed).`;
      if (d.keyframes) msg += ' @keyframes added to global stylesheet.';
      setNotice({ type: 'success', msg }); setPreview(d); setBusy('');
    }, 750);
  };

  const selList = (list, cls) => (
    <div className="efs-c2e-list">
      {list.length ? list.map((s) => <div key={s} className={`efs-c2e-selrow efs-c2e-selrow--${cls}`}>{s}</div>) : <div className="efs-c2e-selrow" style={{ color: 'var(--text-subtle)' }}>—</div>}
    </div>
  );

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="CSS → Etch" sub="Tools · paste & import" pill="Etch active" />
        <p className="efs-card__desc">Paste any CSS stylesheet below. Each selector becomes an Etch style entry. <code>@media</code> conditions are converted to <code>to-rem()</code> syntax, and <code>@keyframes</code> are routed to the global stylesheet.</p>

        <div>
          <p className="efs-field-label" style={{ marginBottom: 6 }}>CSS stylesheet</p>
          <textarea className="efs-ta" spellCheck="false" value={css} onChange={(e) => { setCss(e.target.value); reset(); }} placeholder={'.my-class {\n  color: red;\n  padding: 16px;\n}'} />
        </div>

        {notice && <div className={`efs-c2e-notice efs-c2e-notice--${notice.type}`}>{notice.msg}</div>}

        {preview && (
          <div className="efs-c2e-results">
            <div className="efs-c2e-stats">
              <div className="efs-c2e-stat efs-c2e-stat--ok"><div className="efs-c2e-stat__num">{preview.imported}</div><div className="efs-c2e-stat__label">New styles</div></div>
              <div className="efs-c2e-stat efs-c2e-stat--warn"><div className="efs-c2e-stat__num">{preview.overwritten}</div><div className="efs-c2e-stat__label">Will overwrite</div></div>
              <div className="efs-c2e-stat efs-c2e-stat--skip"><div className="efs-c2e-stat__num">{preview.skipped}</div><div className="efs-c2e-stat__label">Skipped (exist)</div></div>
              {preview.media && <div className="efs-c2e-stat"><div className="efs-c2e-stat__num">{ci('check')}</div><div className="efs-c2e-stat__label">@media → to-rem()</div></div>}
              {preview.keyframes && <div className="efs-c2e-stat"><div className="efs-c2e-stat__num">{ci('check')}</div><div className="efs-c2e-stat__label">@keyframes</div></div>}
            </div>
            {preview.imported_selectors.length > 0 && <React.Fragment><div className="efs-c2e-seclabel">Will import</div>{selList(preview.imported_selectors, 'ok')}</React.Fragment>}
            {preview.overwritten_selectors.length > 0 && <React.Fragment><div className="efs-c2e-seclabel">Will overwrite</div>{selList(preview.overwritten_selectors, 'skip')}</React.Fragment>}
            {preview.skipped_selectors.length > 0 && <React.Fragment><div className="efs-c2e-seclabel">Skipped — already exist</div>{selList(preview.skipped_selectors, 'skip')}</React.Fragment>}
          </div>
        )}
      </div>
      <Foot>
        <Csw checked={overwrite} onChange={() => { setOverwrite((o) => !o); reset(); }} label="Overwrite existing classes" />
        <span className="spacer" />
        <Cbtn variant="ghost" disabled={busy !== ''} iconLeft={busy === 'preview' ? ci('loader-circle', 'spin') : ci('eye')} onClick={doPreview}>{busy === 'preview' ? 'Parsing…' : 'Preview'}</Cbtn>
        <Cbtn disabled={busy !== ''} iconRight={busy === 'import' ? ci('loader-circle', 'spin') : ci('arrow-right')} onClick={doImport}>{busy === 'import' ? 'Importing…' : 'Import to Etch'}</Cbtn>
      </Foot>
    </div>
  );
}

Object.assign(window, { ScreenLicense, ScreenConverter, ScreenCssToEtch });
