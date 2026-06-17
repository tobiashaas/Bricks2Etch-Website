/* global React, Heading, Console, PhaseGrid, useConnectionCheck, usePluginPush, efsIc */
/* Bricks2Etch plugin redesign — screens A: Dashboard, Connect, Plugins, Schema, Token */
const DS_A = window.Bricks2EtchDesignSystem_22a2a0;
const { Button: B, Input: In, Switch: Sw, Checkbox: Cb, Select: Sel, Badge: Bd, Callout: Co, PairBadge: PB } = DS_A;
const A = window.EFS;
const i = window.efsIc;

/* shared: footer + disclosure */
function Foot({ children }) { return <div className="efs-card__foot">{children}</div>; }
function Disclosure({ label, defaultOpen, children }) {
  const [open, setOpen] = React.useState(!!defaultOpen);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [open]);
  return (
    <div className={`efs-disc${open ? ' is-open' : ''}`}>
      <button className="efs-disc__btn" onClick={() => setOpen((o) => !o)}>{i('chevron-down')}{label}</button>
      {open && <div className="efs-disc__panel">{children}</div>}
    </div>
  );
}

/* ============ DASHBOARD ============ */
function DrillModal({ cat, onClose }) {
  const data = A.drill[cat];
  const [q, setQ] = React.useState('');
  React.useEffect(() => {
    window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [q]);
  const total = data.groups.reduce((s, g) => s + g.count, 0);
  const iconFor = cat === 'templates' ? 'layout-template' : cat === 'fields' ? 'puzzle' : 'file-text';
  const ql = q.trim().toLowerCase();
  return ReactDOM.createPortal((
    <div className="efs-modal-ov" onClick={onClose}>
      <div className="efs-modal" onClick={(e) => e.stopPropagation()}>
        <div className="efs-modal__head">
          <div className="efs-modal__top">
            <span className="efs-modal__title">{data.title}</span>
            <span className="efs-modal__count">{total} total</span>
            <DS_A.IconButton label="Close" variant="plain" onClick={onClose}><i data-lucide="x" /></DS_A.IconButton>
          </div>
          <span className="efs-modal__lead">{data.lead}</span>
        </div>
        <div className="efs-modal__search">
          <div className="efs-modal__searchbox">
            {i('search')}
            <input type="text" placeholder={`Search ${cat}…`} value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="efs-modal__body">
          {data.groups.map((g) => {
            const items = ql ? g.items.filter((it) => it.toLowerCase().includes(ql)) : g.items;
            if (ql && items.length === 0) return null;
            const remaining = g.count - g.items.length;
            return (
              <div key={g.label} className={g.excluded ? 'efs-modal__excluded' : ''}>
                <div className="efs-modal__group-h">
                  <span className="efs-modal__group-name">{g.label}</span>
                  <Bd tone={g.excluded ? 'neutral' : 'etch'} size="sm">{g.excluded ? 'excluded' : g.type}</Bd>
                  <span className="spacer" />
                  <span className="efs-modal__group-count">{g.count} {cat === 'fields' ? 'fields' : 'items'}</span>
                </div>
                {items.map((it) => (
                  <div className="efs-mitem" key={it}>
                    <span className="efs-mitem__icn">{i(iconFor)}</span>
                    <span className="efs-mitem__name">{it}</span>
                    <span className="efs-mitem__type">{g.excluded ? '— skipped' : '→ etch'}</span>
                  </div>
                ))}
                {!ql && remaining > 0 && <div className="efs-modal__more">+ {remaining} more {g.label.toLowerCase()}…</div>}
              </div>
            );
          })}
        </div>
        <div className="efs-modal__foot">
          <span className="efs-modal__legend"><span className="dot" />Greyed groups are excluded from this migration</span>
          <span className="spacer" />
          <B size="sm" variant="secondary" onClick={onClose}>Close</B>
        </div>
      </div>
    </div>
  ), document.getElementById('app'));
}

function ScreenDashboard({ ctx }) {
  const [drill, setDrill] = React.useState(null);
  const fixRef = React.useRef(null);
  const flash = () => { const el = fixRef.current; if (el) { el.style.transition = 'box-shadow .3s'; el.style.boxShadow = '0 0 0 2px var(--warning)'; setTimeout(() => { el.style.boxShadow = ''; }, 1200); el.scrollIntoView({ block: 'nearest' }); } };
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Migration" sub={`v${A.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <div className="efs-srccard">
          <div className="efs-srccard__head">
            <span className="efs-srccard__icon"><img src="assets/bricks-icon.png" alt="" /></span>
            <span>
              <span className="efs-srccard__title" style={{ display: 'block' }}>Bricks Builder detected</span>
              <span className="efs-srccard__sub">{A.meta.sourceUrl} · v{A.meta.bricksVersion}</span>
            </span>
            <span className="efs-srccard__pill"><Bd tone="success" dot>Connected</Bd></span>
          </div>
          <div className="efs-tiles">
            {A.tiles.map((t) => (
              <button className="efs-tile" key={t.label} onClick={() => setDrill(t.cat)}>
                <div className="efs-tile__num">{t.num}</div>
                <div className="efs-tile__label">{t.label}</div>
                <span className="efs-tile__view">{i('list')}View</span>
              </button>
            ))}
          </div>
        </div>

        <div className="efs-seclbl">System</div>
        <div>
          {A.system.map((r, idx) => (
            <div key={idx} className={`efs-sysrow${r.clickable ? ' efs-sysrow--clickable' : ''}`} onClick={r.clickable ? flash : undefined}>
              <span className="efs-sysrow__icn">{r.status === 'ok' ? <span className="ok">{i('check')}</span> : r.status === 'warn' ? <span className="warn">{i('triangle-alert')}</span> : <span className="low">{i('x')}</span>}</span>
              <span className="efs-sysrow__label">{r.label}</span>
              <span className="efs-sysrow__detail">{r.detail}</span>
            </div>
          ))}
        </div>

        <div ref={fixRef} className="efs-fixcard">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: 'var(--warning)', display: 'inline-flex' }}>{i('triangle-alert')}</span>
            <strong style={{ fontSize: 'var(--text-md)', color: 'var(--text-strong)' }}>Increase PHP limits</strong>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>detected: Cloudways · LiteSpeed</span>
          </div>
          <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--text-muted)', lineHeight: 1.5 }}>Restrictive PHP limits cause most migration failures. Let the plugin write the settings for you, or apply them via your hoster.</p>
          <div className="efs-fixcard__code">{A.phpRecommended}</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <B size="sm" iconLeft={i('zap')}>Auto-apply limits</B>
            <B size="sm" variant="ghost" iconLeft={i('copy')}>Copy snippet</B>
          </div>
        </div>

        <Disclosure label="Advanced settings">
          {A.perf.map((g) => (
            <div key={g.group}>
              <div className="efs-seclbl" style={{ marginBottom: 10 }}>{g.group}</div>
              <div className="efs-perfgrid">
                {g.fields.map((f) => (
                  <div className="efs-perffield" key={f.name}>
                    <label>{f.label}</label>
                    <In type="number" defaultValue={f.value} mono size="sm" />
                    <span className="efs-perffield__hint">{f.hint}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 8 }}><B size="sm">Save</B><B size="sm" variant="ghost">Reset to defaults</B></div>
        </Disclosure>

        <Disclosure label="Source site cleanup">
          <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--text-muted)', lineHeight: 1.5 }}>Optional: delete every post revision on this source site before migrating. Revisions are never migrated — removing them only trims database weight. Live posts and pages are untouched.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Revisions detected: <strong style={{ color: 'var(--text-strong)' }}>1,840</strong></span>
            <B size="sm" iconLeft={i('eraser')}>Clean revisions</B>
            <B size="sm" variant="ghost">Refresh count</B>
          </div>
        </Disclosure>
      </div>
      <Foot>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>Have the pairing URL from your Etch site ready</span>
        <span className="spacer" />
        <B variant="ghost" onClick={() => ctx.navigate('logs')}>Logs</B>
        <B iconRight={i('arrow-right')} onClick={() => ctx.navigate('connect')}>Start migration</B>
      </Foot>
      {drill && <DrillModal cat={drill} onClose={() => setDrill(null)} />}
    </div>
  );
}

/* ============ STEP 1 — CHECK & CONNECT ============ */
function ScreenConnect({ ctx }) {
  const conn = ctx.conn;
  const isExport = ctx.config.exportMode === 'export';
  const [url, setUrl] = React.useState('https://acme-etch.dev/#_efs_pair=3f9c0a14');
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [conn.phase, isExport]);
  const verified = conn.phase === 'done';

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Check & Connect" sub={`v${A.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <div className="efs-mode">
          <button className={!isExport ? 'is-on' : ''} onClick={() => ctx.setConfig({ exportMode: 'live' })}>Live transfer</button>
          <button className={isExport ? 'is-on' : ''} onClick={() => ctx.setConfig({ exportMode: 'export' })}>Create export file</button>
        </div>

        {isExport ? (
          <Co tone="info" title="Export mode">No pairing URL needed. All migration data is collected into a ZIP you import on the target Etch site. Click continue to configure your export.</Co>
        ) : (
          <React.Fragment>
            <p className="efs-card__desc">Connect your Bricks and Etch instances via a one-time pairing URL. Pairing creates a time-limited, JWT-based connection between the two WordPress installs.</p>
            <div>
              <p className="efs-field-label" style={{ marginBottom: 6 }}>Pairing URL (from Etch site)</p>
              <div className="efs-urlwrap">
                <In className="efs-input" mono value={url} onChange={(e) => setUrl(e.target.value)} iconLeft={i('link')} />
                <B variant="secondary" iconLeft={i('clipboard')}>Paste</B>
              </div>
            </div>
            {conn.phase !== 'idle' && (
              <div className="efs-checks">
                {A.checks.map((c) => {
                  const s = conn.state[c.id] || 'pending';
                  return (
                    <div key={c.id} className={`efs-checkrow efs-checkrow--${s}`}>
                      <span className="efs-checkrow__icn">{s === 'pass' ? i('check') : s === 'fail' ? i('x') : i('loader-circle', 'spin')}</span>
                      {c.label}{c.extra && s === 'pass' ? <span className="efs-checkrow__extra">v{c.extra}</span> : null}
                    </div>
                  );
                })}
              </div>
            )}
            {verified && <div className="efs-status efs-status--success">Connection verified · capacity check applied. You can proceed.</div>}
            <div className="efs-reqs">
              <span className="efs-seclbl">Requirements</span>
              <Bd tone="neutral" icon={i('check')}>Etch target install</Bd>
              <Bd tone="neutral" icon={i('check')}>Plugin active on both</Bd>
              <Bd tone="neutral" icon={i('check')}>PHP 8.1+</Bd>
            </div>
          </React.Fragment>
        )}
      </div>
      <Foot>
        <B variant="ghost" iconLeft={i('arrow-left')} onClick={() => ctx.navigate('dashboard')}>Back</B>
        <span className="spacer" />
        {isExport ? (
          <B iconRight={i('arrow-right')} onClick={() => ctx.goNext('connection', 'plugins')}>Continue</B>
        ) : !verified ? (
          <B iconLeft={i('link')} onClick={conn.run} disabled={conn.phase === 'checking'}>{conn.phase === 'checking' ? 'Connecting…' : 'Pair sites'}</B>
        ) : (
          <B iconRight={i('arrow-right')} onClick={() => ctx.goNext('connection', 'plugins')}>Continue to Plugins</B>
        )}
      </Foot>
    </div>
  );
}

/* ============ STEP 2 — PLUGINS ============ */
function ScreenPlugins({ ctx }) {
  const selectable = A.plugins.filter((p) => !p.locked);
  const selected = ctx.config.selectedPlugins;
  const push = ctx.push;
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [selected, push.phase, push.rowState]);
  const toggle = (slug) => { const next = new Set(selected); next.has(slug) ? next.delete(slug) : next.add(slug); ctx.setConfig({ selectedPlugins: next }); };
  const pushing = push.phase !== 'idle';
  const targetMeta = (p) => {
    if (p.target === 'match') return <span className="efs-row__target efs-row__target--match">On target — same version, skipped</span>;
    if (p.target === 'version_drift') return <span className="efs-row__target efs-row__target--drift">On target v{p.targetVersion} — will overwrite with v{p.version}</span>;
    if (p.target === 'inactive') return <span className="efs-row__target efs-row__target--inactive">Installed but inactive — will activate</span>;
    return <span className="efs-row__target" style={{ color: 'var(--text-subtle)' }}>Not on target — will install</span>;
  };

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Plugins" sub={`v${A.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <p className="efs-card__desc">Select which active plugins should be pushed to the target and activated there. Plugins must be active before Schema Setup so ACF and Meta Box field groups register correctly.</p>
        <div className="efs-rows">
          {A.plugins.map((p) => {
            const on = !p.locked && selected.has(p.slug);
            const row = push.rowState[p.slug];
            return (
              <div key={p.slug} className={`efs-row${on ? ' is-on' : p.locked ? '' : ' is-off'}`}>
                <span className="efs-row__icn">{i('plug')}</span>
                <span className="efs-row__meta">
                  <span className="efs-row__name">{p.name}<span className="efs-row__ver">{p.version}</span></span>
                  {p.locked ? <span className="efs-row__locked">{i('lock')}{p.reason}</span> : (pushing ? null : targetMeta(p))}
                </span>
                {pushing && !p.locked ? (
                  <span className="efs-row__push">
                    {row?.tone === 'running' ? <span className="running">{i('loader-circle', 'spin')}</span> : row?.tone === 'ok' ? <span className="ok">✓</span> : <span className="pending">⋯</span>}
                    {row?.msg}
                  </span>
                ) : p.locked ? null : (
                  <Sw checked={on} onChange={() => toggle(p.slug)} />
                )}
              </div>
            );
          })}
        </div>
        <Co tone="source" title="Why this matters">Field-group definitions reference their plugins. Activating ACF / Meta Box on the target first means the next step can register your fields cleanly.</Co>
      </div>
      <Foot>
        <B variant="ghost" iconLeft={i('arrow-left')} onClick={() => ctx.navigate('connect')}>Back</B>
        <span className="spacer" />
        <B variant="ghost" onClick={() => ctx.goNext('plugins', 'schema', 'skipped')}>Skip</B>
        {push.phase === 'done'
          ? <B iconRight={i('arrow-right')} onClick={() => ctx.goNext('plugins', 'schema')}>Continue to Schema</B>
          : <B iconLeft={i('upload')} onClick={() => push.run(Array.from(selected))} disabled={push.phase === 'pushing' || selected.size === 0}>{push.phase === 'pushing' ? 'Pushing…' : `Push to target (${selected.size})`}</B>}
      </Foot>
    </div>
  );
}

/* ============ STEP 3 — SCHEMA SETUP ============ */
function ScreenSchema({ ctx }) {
  const enabled = ctx.config.schema;
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [enabled]);
  const toggle = (id) => ctx.setConfig({ schema: { ...enabled, [id]: !enabled[id] } });
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Schema Setup" sub={`v${A.meta.pluginVersion} · Bricks → Etch`} pill="Bricks active" />
        <p className="efs-card__desc">Push custom post types and field-group definitions to the target before any content moves — so posts land with their structure intact. Templates run before posts; schema runs before templates.</p>
        <div className="efs-rows">
          {A.schema.map((g) => {
            const on = enabled[g.id];
            return (
              <div key={g.id} className={`efs-row${on ? ' is-on' : ' is-off'}`}>
                <span className="efs-row__icn">{i(g.icon)}</span>
                <span className="efs-row__meta">
                  <span className="efs-row__name">{g.label}<span className="efs-row__ver">{g.count} {g.id === 'cpt' ? 'types' : 'fields'}</span></span>
                  <span className="efs-row__sub">{g.items.join(' · ')}</span>
                </span>
                <Sw checked={on} onChange={() => toggle(g.id)} />
              </div>
            );
          })}
        </div>
        <Co tone="warning" title="Honest expectations">Most CPTs and field groups map cleanly. Unusual field types or third-party providers may need a quick check on the Etch side after the run.</Co>
      </div>
      <Foot>
        <B variant="ghost" iconLeft={i('arrow-left')} onClick={() => ctx.navigate('plugins')}>Back</B>
        <span className="spacer" />
        <B variant="ghost" onClick={() => ctx.goNext('schema', 'select', 'skipped')}>Skip</B>
        <B iconLeft={i('upload')} onClick={() => ctx.goNext('schema', 'select')}>Push schema to target</B>
      </Foot>
    </div>
  );
}

/* ============ ETCH SIDE — TOKEN GENERATOR ============ */
function ScreenToken({ ctx }) {
  const [tab, setTab] = React.useState('pair');
  const [generated, setGenerated] = React.useState(false);
  const [recv, setRecv] = React.useState(-1); // -1 idle, 0..100 progress
  const timer = React.useRef(null);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [tab, generated, recv]);
  React.useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const startReceive = () => {
    if (timer.current) clearInterval(timer.current);
    setRecv(0);
    timer.current = setInterval(() => setRecv((p) => { if (p >= 100) { clearInterval(timer.current); return 100; } return Math.min(100, p + 7); }), 240);
  };
  const recvDone = recv >= 100;
  const status = [
    { k: 'Etch', v: 'v0.9.6 detected' },
    { k: 'PHP version', v: '8.2.18' },
    { k: 'Site URL', v: 'acme-etch.dev' },
    { k: 'HTTPS', v: 'Enabled' },
  ];

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Token Generator" sub={`v${A.meta.pluginVersion} · Etch site`} pill="Etch active" />
        <div className="efs-mode">
          <button className={tab === 'pair' ? 'is-on' : ''} onClick={() => setTab('pair')}>Generate URL</button>
          <button className={tab === 'import' ? 'is-on' : ''} onClick={() => setTab('import')}>Import from file</button>
        </div>
        {tab === 'pair' ? (
          <React.Fragment>
            <p className="efs-card__desc">Create a one-time pairing URL and paste it on the Bricks site, in the “Check & Connect” step. You can watch the migration status from here.</p>
            {!generated ? (
              <B iconLeft={i('key-round')} onClick={() => setGenerated(true)}>Generate URL</B>
            ) : (
              <React.Fragment>
                <p className="efs-field-label" style={{ marginBottom: 6 }}>Generated URL</p>
                <div className="efs-urlwrap">
                  <In className="efs-input" mono readOnly value="https://acme-etch.dev/#_efs_pair=3f9c0a14d2e8" />
                  <B variant="secondary" iconLeft={i('copy')}>Copy</B>
                </div>
                <span className="efs-tokenmeta">{i('clock')}Valid once · expires after 15 minutes</span>
              </React.Fragment>
            )}

            {recv < 0 ? (
              <Co tone="info" title="Receive mode">When the Bricks site starts pushing, this screen shows live receive progress. Trigger a demo to preview it.</Co>
            ) : (
              <div className={`efs-recv${recvDone ? ' efs-recv--done' : ''}`}>
                <div className="efs-recv__head">
                  <span className="efs-recv__title">{recvDone ? 'Migration received' : 'Receiving migration'}</span>
                  <Bd tone={recvDone ? 'etch' : 'info'} dot={!recvDone}>{recvDone ? 'Complete' : 'Etch receive mode'}</Bd>
                </div>
                <p className="efs-recv__sub">{recvDone ? 'Incoming data from acme-bricks.dev has been processed.' : 'Incoming data from acme-bricks.dev is being processed.'}</p>
                <Prog value={recv} tone="arc" size="lg" valueText={`${recv}%`} />
                <span className="efs-recv__items">{Math.round((recv / 100) * 318)} / 318 items · templates, posts, media</span>
                {recvDone && <B size="sm" iconRight={i('arrow-right')} style={{ marginTop: 4 }}>View received content</B>}
              </div>
            )}
          </React.Fragment>
        ) : (
          <React.Fragment>
            <p className="efs-card__desc">Upload an export ZIP created on the Bricks site to import all content, CSS, media, and schema data — no live connection required.</p>
            <div className="efs-drop">
              <div className="efs-drop__icn">{i('upload-cloud')}</div>
              <div className="efs-drop__label">Drop ZIP files here or click to select</div>
              <div className="efs-drop__hint">Main export + all media parts in one drop</div>
            </div>
            <B disabled iconLeft={i('play')}>Start import</B>
          </React.Fragment>
        )}

        <div className="efs-seclbl" style={{ marginTop: 4 }}>System status</div>
        <div className="efs-statusrows">
          {status.map((s) => (
            <div className="efs-statusrow" key={s.k}><span className="efs-statusrow__k">{s.k}</span><span className="efs-statusrow__v">{s.v}</span></div>
          ))}
        </div>
      </div>
      {tab === 'pair' && (
        <Foot>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>The migration key is generated automatically in the background.</span>
          <span className="spacer" />
          {recv < 0 && <B variant="ghost" iconLeft={i('radio')} onClick={startReceive}>Simulate incoming migration</B>}
          {recv >= 0 && !recvDone && <B variant="ghost" disabled iconLeft={i('loader-circle', 'spin')}>Receiving…</B>}
          {recvDone && <B variant="ghost" iconLeft={i('rotate-cw')} onClick={() => setRecv(-1)}>Reset</B>}
        </Foot>
      )}
    </div>
  );
}

Object.assign(window, { Foot, Disclosure, ScreenDashboard, ScreenConnect, ScreenPlugins, ScreenSchema, ScreenToken });
