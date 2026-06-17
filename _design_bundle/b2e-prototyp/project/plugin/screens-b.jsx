/* global React, Heading, Console, PhaseGrid, Foot, efsIc */
/* Bricks2Etch plugin redesign — screens B: Select & Map, Preview, Migrate, Post-Migration, Logs */
const DS_B = window.Bricks2EtchDesignSystem_22a2a0;
const { Button: Bt, Input: Inp, Switch: Swt, Checkbox: Chk, Select: Slt, Badge: Bdg, Callout: Cal, ProgressBar: Prog, MappingRow: MapRow } = DS_B;
const E = window.EFS;
const k = window.efsIc;

/* ============ STEP 4 — SELECT & MAP ============ */
function ScreenSelect({ ctx }) {
  const [tab, setTab] = React.useState('content');
  const cfg = ctx.config;
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [tab, cfg]);

  const enabledTypes = E.postTypes.filter((p) => cfg.types[p.slug]).length;
  const cfActive = E.cfGroups.filter((g) => cfg.cf[g.id]).length;
  const toggleType = (slug) => ctx.setConfig({ types: { ...cfg.types, [slug]: !cfg.types[slug] } });
  const toggleCf = (id) => ctx.setConfig({ cf: { ...cfg.cf, [id]: !cfg.cf[id] } });
  const mapStatus = (p) => p.mapped ? 'mapped' : 'review';

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Select & Map" sub={`v${E.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <p className="efs-card__desc">Choose what to migrate and where — content, templates, and custom fields. Only what you enable crosses over.</p>
        <div className="efs-itabs">
          <button className={`efs-itab${tab === 'content' ? ' is-on' : ''}`} onClick={() => setTab('content')}>{k('files')}Content & Templates<span className="efs-itab__badge">{enabledTypes} types</span></button>
          <button className={`efs-itab${tab === 'fields' ? ' is-on' : ''}`} onClick={() => setTab('fields')}>{k('puzzle')}Custom Fields<span className="efs-itab__badge">{cfActive} groups</span></button>
        </div>

        {tab === 'content' ? (
          <React.Fragment>
            <div className="efs-seclbl">Post types → Etch mapping</div>
            <div className="efs-rows">
              {E.postTypes.map((p) => (
                <MapRow key={p.slug}
                  control={<Swt checked={!!cfg.types[p.slug]} onChange={() => toggleType(p.slug)} />}
                  icon={k('file-text')} source={p.label} sourceType={`${p.count} items`}
                  target={p.target || '— choose —'} status={cfg.types[p.slug] ? mapStatus(p) : 'excluded'} />
              ))}
            </div>

            <div className="efs-seclbl">Templates</div>
            <div className="efs-row" style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}>
              <span className="efs-row__icn">{k('layout-template')}</span>
              <span className="efs-row__meta"><span className="efs-row__name">42 Bricks templates</span><span className="efs-row__sub">Header, footer, single, archive, loop items</span></span>
              <Swt checked={cfg.includeIndex} onChange={() => ctx.setConfig({ includeIndex: !cfg.includeIndex })} label="+ index" />
            </div>

            <div className="efs-seclbl">Media</div>
            <div className="efs-radio">
              {[['disabled', 'Exclude', 'No media'], ['used_only', 'Used only', '~640 files'], ['all', 'All media', '1,204 files']].map(([v, t, s]) => (
                <button key={v} className={cfg.mediaScope === v ? 'is-on' : ''} onClick={() => ctx.setConfig({ mediaScope: v })}>
                  <span className="efs-radio__t">{t}</span><span>{s}</span>
                </button>
              ))}
            </div>
            <div className="efs-row" style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}>
              <span className="efs-row__icn">{k('scissors')}</span>
              <span className="efs-row__meta"><span className="efs-row__name">Restrict CSS to used classes</span><span className="efs-row__sub">Only export classes actually referenced by migrated content</span></span>
              <Swt checked={cfg.restrictCss} onChange={() => ctx.setConfig({ restrictCss: !cfg.restrictCss })} />
            </div>

            <div className="efs-seclbl">Fonts & forms</div>
            <div className="efs-rows">
              <div className={`efs-row${cfg.includeFonts ? ' is-on' : ' is-off'}`}>
                <span className="efs-row__icn">{k('type')}</span>
                <span className="efs-row__meta"><span className="efs-row__name">Custom fonts</span><span className="efs-row__sub">{E.fonts.map((f) => f.label).join(', ')} · 6 files</span></span>
                <Swt checked={cfg.includeFonts} onChange={() => ctx.setConfig({ includeFonts: !cfg.includeFonts })} />
              </div>
              <div className={`efs-row${cfg.includeForms ? ' is-on' : ' is-off'}`}>
                <span className="efs-row__icn">{k('square-check-big')}</span>
                <span className="efs-row__meta"><span className="efs-row__name">Forms</span><span className="efs-row__sub">WS Form (2) + Fluent Forms (1) · with submissions</span></span>
                <Swt checked={cfg.includeForms} onChange={() => ctx.setConfig({ includeForms: !cfg.includeForms })} />
              </div>
              <div className={`efs-row${cfg.includeAcss ? ' is-on' : ' is-off'}`}>
                <span className="efs-row__icn">{k('palette')}</span>
                <span className="efs-row__meta"><span className="efs-row__name">Automatic.css settings</span><span className="efs-row__sub">Normalise ACSS v3 → v4 scale and tokens</span></span>
                <Swt checked={cfg.includeAcss} onChange={() => ctx.setConfig({ includeAcss: !cfg.includeAcss })} />
              </div>
            </div>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <div className="efs-seclbl">Field groups</div>
            <div className="efs-rows">
              {E.cfGroups.map((g) => (
                <div key={g.id} className={`efs-row${cfg.cf[g.id] ? ' is-on' : ' is-off'}`}>
                  <span className="efs-row__icn">{k('puzzle')}</span>
                  <span className="efs-row__meta"><span className="efs-row__name">{g.label}<Bdg tone="neutral" size="sm">{g.provider}</Bdg></span><span className="efs-row__sub">{g.fields} fields</span></span>
                  <Swt checked={!!cfg.cf[g.id]} onChange={() => toggleCf(g.id)} />
                </div>
              ))}
            </div>
            <div>
              <Inp label="Exclude meta keys" mono defaultValue="_edit_lock, _bricks_page_content_2" hint="Comma-separated. Matching post meta will not be migrated." />
            </div>
          </React.Fragment>
        )}
      </div>
      <Foot>
        <Bt variant="ghost" iconLeft={k('arrow-left')} onClick={() => ctx.navigate('schema')}>Back</Bt>
        <span className="spacer" />
        <Bt iconRight={k('arrow-right')} onClick={() => ctx.goNext('select', 'preview')}>Continue to Preview</Bt>
      </Foot>
    </div>
  );
}

/* ============ STEP 5 — PREVIEW ============ */
function ScreenPreview({ ctx }) {
  const cfg = ctx.config;
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, []);
  const items = E.postTypes.filter((p) => cfg.types[p.slug]).reduce((s, p) => s + p.count, 0);
  const mappings = E.postTypes.filter((p) => cfg.types[p.slug] && p.target).map((p) => `${p.slug} → ${p.target}`).join(', ');
  const mediaTxt = cfg.mediaScope === 'disabled' ? 'Excluded' : cfg.mediaScope === 'all' ? '1,204 files · all' : '~640 files · used only';
  const cfFields = E.cfGroups.filter((g) => cfg.cf[g.id]).reduce((s, g) => s + g.fields, 0);
  const cfGroups = E.cfGroups.filter((g) => cfg.cf[g.id]).length;
  const rows = [
    { icn: 'files', label: `${items} content items`, detail: mappings || 'No mappings selected' },
    { icn: 'image', label: 'Media', detail: mediaTxt },
    { icn: 'layout-template', label: '42 Bricks templates', detail: cfg.includeIndex ? '+ index template' : 'without index template' },
    { icn: 'puzzle', label: 'Custom fields', detail: `${cfGroups} groups · ${cfFields} fields` },
    { icn: 'type', label: 'Fonts & extras', detail: [cfg.includeFonts && 'fonts', cfg.includeForms && 'forms', cfg.includeAcss && 'ACSS'].filter(Boolean).join(', ') || 'none' },
  ];
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Preview" sub={`v${E.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <p className="efs-card__desc">Review what will be migrated before the process starts. Templates run before posts; the workflow is re-runnable if you need to retry.</p>
        <Cal tone="warning" title="One last check">max_input_vars is 1000 — recommended ≥ 3000. Large migrations may be truncated. Apply the PHP-limits fix from the dashboard if you hit issues.</Cal>
        {rows.map((r) => (
          <div className="efs-sumrow" key={r.label}>
            <span className="efs-sumrow__icn">{k(r.icn)}</span>
            <span className="efs-sumrow__label">{r.label}</span>
            <span className="efs-sumrow__detail">{r.detail}</span>
          </div>
        ))}
      </div>
      <Foot>
        <Bt variant="ghost" iconLeft={k('arrow-left')} onClick={() => ctx.navigate('select')}>Back</Bt>
        <span className="spacer" />
        <Bt iconRight={k('arrow-right')} onClick={() => ctx.goNext('preview', 'migrate')}>
          {cfg.exportMode === 'export' ? 'Create export' : 'Start migration'}
        </Bt>
      </Foot>
    </div>
  );
}

/* ============ STEP 6 — MIGRATE ============ */
function ScreenMigrate({ ctx }) {
  if (ctx.config.exportMode === 'export') return <MigrateExport ctx={ctx} />;
  if (ctx.outcome === 'failure') return <MigrateFailure ctx={ctx} />;
  return <MigrateRun ctx={ctx} />;
}

function MigrateRun({ ctx }) {
  const run = ctx.run;
  React.useEffect(() => {
    const embedded = window.parent !== window;
    if (embedded) { run.reset(); run.start(); }   // replay fresh on each embedded visit
    else if (run.status === 'idle') run.start();
    window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
  }, []);
  React.useEffect(() => {
    // Only auto-advance to the summary when running standalone. When embedded
    // (e.g. the marketing "How it works" walkthrough drives this), stay on the
    // migrate screen so the run stays watchable — the host advances steps itself.
    const embedded = window.parent !== window;
    if (run.status === 'done' && !embedded) { const t = setTimeout(() => ctx.navigate('post'), 1300); return () => clearTimeout(t); }
  }, [run.status]);
  const counter = run.status === 'running' ? `phase ${Math.min(run.phase + 1, E.phases.length)} / ${E.phases.length}` : run.status === 'done' ? 'complete' : '';
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title={run.status === 'done' ? 'Migration complete' : 'Migration running…'} sub={`v${E.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <div className="efs-prog">
          <div className="efs-prog__pct">{run.pct}%</div>
          <div style={{ width: '100%', maxWidth: 440 }}><Prog value={run.pct} tone="arc" size="lg" showValue={false} /></div>
          <div className="efs-prog__counter">{counter}</div>
        </div>
        <PhaseGrid status={run.status} phase={run.phase} />
        <Console lines={run.lines} empty="Starting migration…" />
      </div>
      <Foot>
        <span className="spacer" />
        {run.status === 'done'
          ? <Bt iconRight={k('arrow-right')} onClick={() => ctx.navigate('post')}>View summary</Bt>
          : <Bt variant="danger" iconLeft={k('x')} onClick={() => { run.reset(); ctx.navigate('dashboard'); }}>Cancel</Bt>}
      </Foot>
    </div>
  );
}

function MigrateFailure({ ctx }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [copied]);
  const lvlTone = (l) => l === 'error' ? 'danger' : l === 'warning' ? 'warning' : 'info';
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Migration failed" sub={`v${E.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <div className="efs-prog">
          <div className="efs-prog__pct" style={{ color: 'var(--danger)' }}>62%</div>
          <div style={{ width: '100%', maxWidth: 440 }}><Prog value={62} tone="source" size="lg" showValue={false} /></div>
          <div className="efs-prog__counter" style={{ color: 'var(--danger)' }}>stopped at phase 8 / 10 · media</div>
        </div>
        <Cal tone="danger" title="Migration stopped due to an error">Target returned HTTP 500 during the media phase. 286 posts and 42 templates already transferred — the run is re-runnable and will resume where it stopped.</Cal>
        <div className="efs-failcard">
          <div className="efs-failcard__head">
            <span className="efs-failcard__title">Recent log entries</span>
            <span className="spacer" />
            <Bt size="sm" variant="ghost" iconLeft={k(copied ? 'check' : 'clipboard')} onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? 'Copied' : 'Copy diagnostics'}</Bt>
            <Bt size="sm" variant="ghost" iconLeft={k('scroll-text')} onClick={() => ctx.navigate('logs')}>Open full logs</Bt>
          </div>
          <div className="efs-failcard__list">
            {E.failLogs.map((l, idx) => (
              <div className="efs-failrow" key={idx}>
                <Bd tone={lvlTone(l.level)} size="sm">{l.level}</Bd>
                <span className="efs-failrow__ts">{l.ts}</span>
                <span className="efs-failrow__tag">{l.tag}</span>
                <span className="efs-failrow__msg">{l.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Foot>
        <Bt variant="ghost" iconLeft={k('arrow-left')} onClick={() => ctx.navigate('dashboard')}>Back to dashboard</Bt>
        <span className="spacer" />
        <Bt iconLeft={k('rotate-cw')} onClick={() => { ctx.run.reset(); ctx.navigate('preview'); }}>Retry migration</Bt>
      </Foot>
    </div>
  );
}

function MigrateExport({ ctx }) {
  const [phase, setPhase] = React.useState('building'); // building | done
  React.useEffect(() => {
    window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
    const t = setTimeout(() => setPhase('done'), 1400);
    return () => clearTimeout(t);
  }, []);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [phase]);
  const done = phase === 'done';
  const parts = [
    { name: 'bricks2etch-data.zip', size: '4.2 MB', primary: true },
    { name: 'media-part-01.zip', size: '48.0 MB' },
    { name: 'media-part-02.zip', size: '48.0 MB' },
    { name: 'media-part-03.zip', size: '22.6 MB' },
  ];
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title={done ? 'Export complete' : 'Creating export…'} sub={`v${E.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <div className="efs-prog">
          <div className="efs-prog__pct">{done ? '100' : '60'}%</div>
          <div style={{ width: '100%', maxWidth: 440 }}><Prog value={done ? 100 : 60} tone="arc" size="lg" showValue={false} /></div>
          <div className="efs-prog__counter">{done ? 'ready to download' : 'collecting migration data…'}</div>
        </div>
        {done && (
          <React.Fragment>
            <Cal tone="success" title="Your export is ready">Download all files and import them on the target Etch site via Token Generator → Import from file. No live connection needed.</Cal>
            <div className="efs-dllist">
              {parts.map((p) => (
                <div className={`efs-dlrow${p.primary ? ' efs-dlrow--primary' : ''}`} key={p.name}>
                  <span className="efs-dlrow__icn">{k('file-archive')}</span>
                  <span className="efs-dlrow__name">{p.name}</span>
                  <span className="efs-dlrow__size">{p.size}</span>
                  <Bt size="sm" variant={p.primary ? 'primary' : 'secondary'} iconLeft={k('download')}>Download</Bt>
                </div>
              ))}
            </div>
          </React.Fragment>
        )}
      </div>
      <Foot>
        <span className="spacer" />
        {done
          ? <Bt iconLeft={k('check')} onClick={() => ctx.navigate('dashboard')}>Back to dashboard</Bt>
          : <Bt variant="danger" iconLeft={k('x')} onClick={() => ctx.navigate('dashboard')}>Cancel</Bt>}
      </Foot>
    </div>
  );
}

/* ============ POST-MIGRATION ============ */
function ScreenPost({ ctx }) {
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, []);
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Migration complete" sub={`v${E.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <div className="efs-success">
          <span className="efs-success__check">{k('check')}</span>
          <span className="efs-success__title">All done — review on Etch</span>
          <span className="efs-success__sub">286 posts, 42 templates, 1,204 media files and your field data are now on acme-etch.dev. 1 item is queued for review (Hero Slider). QA the queued items, then go live.</span>
        </div>
        <Cal tone="source" title="1 item needs follow-up">Interactive specialty elements (sliders, tabs, Frames) may need a quick manual pass on the Etch side — that is expected, not a failure.</Cal>
      </div>
      <Foot>
        <Bt variant="ghost" iconLeft={k('scroll-text')} onClick={() => ctx.navigate('logs')}>View logs</Bt>
        <span className="spacer" />
        <Bt iconLeft={k('check')} onClick={() => { ctx.run.reset(); ctx.navigate('dashboard'); }}>Done</Bt>
      </Foot>
    </div>
  );
}

/* ============ LOGS ============ */
function ScreenLogs({ ctx }) {
  const [src, setSrc] = React.useState('migration');
  const [quick, setQuick] = React.useState('all');
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [src, quick]);
  const mig = E.logs.filter((l) => l.source === 'migration').length;
  const sec = E.logs.filter((l) => l.source === 'security').length;
  let rows = E.logs.filter((l) => l.source === src);
  if (quick === 'errors') rows = rows.filter((l) => ['error', 'warning'].includes(l.level));
  if (quick === 'media') rows = rows.filter((l) => l.component === 'media');
  if (quick === 'http') rows = rows.filter((l) => (l.code || '').includes('http'));

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Logs" sub={`v${E.meta.pluginVersion} · Overview`} pill="Logs" />
        <div className="efs-logbar">
          <div className="efs-logtabs">
            <button className={`efs-logtab${src === 'migration' ? ' is-on' : ''}`} onClick={() => setSrc('migration')}>Migration<span className="efs-logtab__count">{mig}</span></button>
            <button className={`efs-logtab${src === 'security' ? ' is-on' : ''}`} onClick={() => setSrc('security')}>Security<span className="efs-logtab__count">{sec}</span></button>
          </div>
          <div className="efs-logactions">
            <Bt size="sm" iconLeft={k('package')}>Support bundle</Bt>
            <Bt size="sm" variant="ghost" iconLeft={k('refresh-cw')}>Refresh</Bt>
          </div>
        </div>
        <div className="efs-logquick">
          {[['all', 'All'], ['errors', 'Errors & warnings'], ['media', 'Media'], ['http', 'Target HTTP']].map(([v, t]) => (
            <button key={v} className={quick === v ? 'is-on' : ''} onClick={() => setQuick(v)}>{t}</button>
          ))}
        </div>
        <div className="efs-logfilters">
          <Slt label="Severity" size="sm" options={['All', 'Info', 'Warning', 'Error', 'Critical']} />
          <Slt label="Component" size="sm" options={['All', 'media', 'templates', 'css', 'plugins']} />
          <div style={{ flex: 1, minWidth: 160 }}><Inp size="sm" label="Search" placeholder="event code, phase, message" iconLeft={k('search')} /></div>
        </div>
        {rows.length === 0 ? <div className="efs-empty">No logs match the current filters.</div> : (
          <div className="efs-loglist">
            {rows.map((l, idx) => (
              <div className="efs-logrow" key={idx}>
                <span className="efs-logrow__time">{l.time}</span>
                <span className={`efs-logrow__badge efs-logrow__badge--${l.level}`}>{l.level}</span>
                <span className="efs-logrow__body">
                  <span className="efs-logrow__msg" style={{ display: 'block' }}>{l.message}</span>
                  <span className="efs-logrow__sub">{[l.component && `component:${l.component}`, l.phase && `phase:${l.phase}`, l.code && `code:${l.code}`].filter(Boolean).join(' · ')}</span>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { ScreenSelect, ScreenPreview, ScreenMigrate, ScreenPost, ScreenLogs, MigrateFailure, MigrateExport });
