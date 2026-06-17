/* global React, Heading, Foot, efsIc */
/* Bricks2Etch — screens D: Diagnostics + No-builder */
const DS_D = window.Bricks2EtchDesignSystem_22a2a0;
const { Button: Dbtn, Badge: Dbd } = DS_D;
const DD = window.EFS;
const di = window.efsIc;

function DiagRow({ k, v, hint }) {
  return (
    <div className="efs-diagrow">
      <span className="efs-diagrow__k">{k}</span>
      <span className="efs-diagrow__v">{v}{hint ? <em className="efs-diagrow__hint"> {hint}</em> : null}</span>
    </div>
  );
}
function DiagCard({ title, letter, pill, pillTone, sub, full, children }) {
  return (
    <div className={`efs-diagcard${full ? ' efs-diagcard--full' : ''}`}>
      <div className="efs-diagcard__head">
        <span className="efs-diagcard__title">{letter ? <span className="efs-diagcard__letter">{letter}</span> : null}{title}</span>
        {pill ? <Dbd tone={pillTone || 'neutral'} size="sm">{pill}</Dbd> : sub ? <span className="efs-diagcard__sub">{sub}</span> : null}
      </div>
      <div className="efs-diagcard__body">{children}</div>
    </div>
  );
}

function ScreenDiagnostics() {
  const G = DD.diagnostics;
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [copied]);
  const copy = () => { setCopied(true); setTimeout(() => setCopied(false), 1600); };
  const lvlTone = (l) => l === 'error' ? 'danger' : l === 'warning' ? 'warning' : 'info';

  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Diagnostics" sub={`v${DD.meta.pluginVersion} · support snapshot`} pill="Read-only" />
        <p className="efs-card__desc">Read-only system snapshot for support and troubleshooting. No changes are made by viewing this page.</p>
        <div className="efs-diagbar">
          <Dbtn size="sm" iconLeft={di(copied ? 'check' : 'clipboard')} onClick={copy}>{copied ? 'Copied as Markdown' : 'Copy as Markdown'}</Dbtn>
          <Dbtn size="sm" variant="ghost" iconLeft={di('refresh-cw')}>Refresh</Dbtn>
          <span className="efs-diagbar__ts">Snapshot taken: {G.collectedAt} UTC</span>
        </div>

        <div className="efs-diaggrid">
          <DiagCard letter="A" title="Plugin & Build" pill={G.plugin.inSync ? 'in sync' : 'schema drift'} pillTone={G.plugin.inSync ? 'success' : 'danger'}>
            {G.plugin.rows.map((r) => <DiagRow key={r.k} {...r} />)}
          </DiagCard>
          <DiagCard letter="B" title="Server Environment" pill={G.server.warn ? 'tight limit' : 'OK'} pillTone={G.server.warn ? 'warning' : 'success'}>
            {G.server.rows.map((r) => <DiagRow key={r.k} {...r} />)}
          </DiagCard>
          <DiagCard full title="Computed Execution Budgets" sub="Effective limits the headless runner uses on this server.">
            {G.budgets.map((r) => <DiagRow key={r.k} {...r} />)}
          </DiagCard>
          <DiagCard full letter="C" title="Action Scheduler" sub={G.scheduler.available ? 'AS table detected' : 'AS table not found'}>
            <div className="efs-diagtable-wrap">
              <table className="efs-diagtable">
                <thead><tr><th>Hook</th><th>Pending</th><th>In progress</th><th>Completed</th><th>Failed</th><th>Next (UTC)</th><th>Last done</th></tr></thead>
                <tbody>
                  {G.scheduler.hooks.map((h) => (
                    <tr key={h.hook}>
                      <td>{h.hook}</td><td>{h.pending}</td><td>{h.inProgress}</td><td>{h.completed}</td>
                      <td className={h.failed ? 'efs-diagtable__bad' : ''}>{h.failed}</td><td>{h.next}</td><td>{h.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DiagCard>
          <DiagCard full letter="D" title="Active Migration" pill={G.migration.status} pillTone="info">
            {G.migration.rows.map((r) => <DiagRow key={r.k} {...r} />)}
            <div className="efs-diagcard__sublabel">Recent log events (most recent first)</div>
            <div className="efs-diagtable-wrap">
              <table className="efs-diagtable">
                <thead><tr><th>Time</th><th>Level</th><th>Phase</th><th>Category</th><th>Message</th></tr></thead>
                <tbody>
                  {G.migration.logs.map((l, idx) => (
                    <tr key={idx}>
                      <td>{l.time}</td><td><Dbd tone={lvlTone(l.level)} size="sm">{l.level}</Dbd></td>
                      <td>{l.phase}</td><td>{l.cat}</td><td style={{ whiteSpace: 'normal' }}>{l.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DiagCard>
        </div>
      </div>
    </div>
  );
}

function ScreenNoBuilder() {
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, []);
  return (
    <div className="efs-card efs-screen">
      <div className="efs-card__body">
        <Heading title="Neither Bricks nor Etch detected" sub={`v${DD.meta.pluginVersion} · no builder active`} pill="No builder" />
        <div className="efs-nobuilder">
          <span className="efs-nobuilder__icn">{di('plug-zap')}</span>
          <p className="efs-card__desc" style={{ textAlign: 'center', maxWidth: '52ch' }}>Bricks2Etch needs either <strong>Bricks Builder</strong> or <strong>Etch</strong> active on this site. Activate one and reload this page.</p>
          <p className="efs-card__desc" style={{ textAlign: 'center', maxWidth: '52ch', color: 'var(--text-subtle)' }}>Bricks is required on the source site you migrate from. Etch is required on the target site you migrate to.</p>
        </div>
      </div>
      <Foot>
        <span className="spacer" />
        <Dbtn variant="secondary" iconLeft={di('puzzle')}>Open Plugins page</Dbtn>
      </Foot>
    </div>
  );
}

Object.assign(window, { ScreenDiagnostics, ScreenNoBuilder });
