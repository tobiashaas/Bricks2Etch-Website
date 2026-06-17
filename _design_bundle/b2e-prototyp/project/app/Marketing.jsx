/* global React */
/* Bricks2Etch prototype — marketing landing + checkout overlay */
const { Button: MK_Button, Badge: MK_Badge, Card: MK_Card, Callout: MK_Callout,
        PairBadge: MK_PairBadge, ProgressBar: MK_ProgressBar, Input: MK_Input } = window.Bricks2EtchDesignSystem_22a2a0;
const MK = window.B2E_DATA;
const MIcn = (n) => <i data-lucide={n} />;

const ASSET = (p) => `assets/${p}`;

function Wordmark() {
  return <span className="mkt-wordmark">Bricks<em>2</em>Etch</span>;
}

function MktNav({ onBuy }) {
  return (
    <header className="mkt-nav">
      <div className="mkt-container mkt-nav__inner">
        <a className="mkt-brand" href="#top"><img src={ASSET('etch-icon.svg')} alt="" width="30" height="30" style={{borderRadius:'7px'}} /><Wordmark /></a>
        <nav className="mkt-nav__links">
          <a className="mkt-nav__link" href="#features">Features</a>
          <a className="mkt-nav__link" href="#benefits">Why</a>
          <a className="mkt-nav__link" href="#pricing">Pricing</a>
          <a className="mkt-nav__link" href="#faq">FAQ</a>
        </nav>
        <div className="mkt-nav__actions">
          <a className="mkt-nav__account" onClick={onBuy}>{MIcn('user-round')}Account</a>
          <MK_Button size="sm" iconRight={MIcn('arrow-right')} onClick={onBuy}>Buy now</MK_Button>
        </div>
      </div>
    </header>
  );
}

function HeroMock() {
  const frameRef = React.useRef(null);
  const wrapRef = React.useRef(null);
  const [scale, setScale] = React.useState(0.46);
  const FRAME_W = 1180;
  const driveToRun = () => {
    const w = frameRef.current && frameRef.current.contentWindow;
    if (w) w.postMessage({ type: 'efs-goto', screen: 'migrate', side: 'bricks' }, '*');
  };
  React.useEffect(() => {
    const onMsg = (e) => { if (e.data && e.data.type === 'efs-ready') driveToRun(); };
    window.addEventListener('message', onMsg);
    const fit = () => { const el = wrapRef.current; if (el) setScale(el.clientWidth / FRAME_W); };
    fit();
    const ro = new ResizeObserver(fit);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => { window.removeEventListener('message', onMsg); ro.disconnect(); };
  }, []);
  return (
    <div className="mkt-mock">
      <div className="mkt-mock__bar">
        <span className="mkt-mock__dot" /><span className="mkt-mock__dot" /><span className="mkt-mock__dot" />
        <span className="mkt-mock__url">{MIcn('lock')}acme-etch.dev/wp-admin/admin.php?page=bricks2etch</span>
      </div>
      <div className="mkt-mock__preview" ref={wrapRef} style={{ height: `${768 * scale}px` }}>
        <iframe ref={frameRef} className="mkt-mock__frame" src="Bricks2Etch%20Plugin%20Redesign.html"
          title="Bricks2Etch plugin preview" scrolling="no" tabIndex="-1" aria-hidden="true"
          style={{ transform: `scale(${scale})` }} onLoad={driveToRun} />
      </div>
    </div>
  );
}

function MktHero({ onBuy }) {
  return (
    <section className="mkt-hero" id="top">
      <div className="mkt-container mkt-hero__grid">
        <div className="mkt-hero__copy">
          <span className="mkt-eyebrow">{MIcn('arrow-right-left')}The only Bricks → Etch migration</span>
          <h1 className="mkt-hero__title">From Bricks to Etch — <span className="mkt-hero__grad">without rebuilding from scratch.</span></h1>
          <p className="mkt-hero__sub">
            Migrate global styles, templates, posts, media, custom fonts, and dynamic data through a
            guided WordPress wizard — with cleaner exported CSS/HTML, dependable media handling, and an
            admin UI built for long runs.
          </p>
          <div className="mkt-hero__cta">
            <MK_Button size="lg" iconRight={MIcn('arrow-right')} onClick={onBuy}>Get Bricks2Etch</MK_Button>
            <MK_Button as="a" href="#how" size="lg" variant="ghost" iconLeft={MIcn('play')}
              onClick={(e) => { e.preventDefault(); const el = document.getElementById('how'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>See it in action</MK_Button>
          </div>
          <div className="mkt-hero__meta">
            <span className="mkt-hero__meta-item">{MIcn('badge-check')}€99 · pay once, unlimited sites</span>
            <span className="mkt-hero__meta-item">{MIcn('shield-check')}JWT-secured site pairing</span>
          </div>
        </div>
        <div className="mkt-hero__visual"><HeroMock /></div>
      </div>
    </section>
  );
}

function MktFeatures() {
  return (
    <section className="mkt-section" id="features">
      <div className="mkt-container">
        <div className="mkt-section__head">
          <span className="mkt-eyebrow">Features</span>
          <h2 className="mkt-section__title">Everything you need to move Bricks sites to Etch</h2>
          <p className="mkt-section__lead">
            Bricks2Etch carries structure and work from Bricks into Etch — global styles, templates,
            posts, media, field data, and components — in one coordinated workflow.
          </p>
        </div>
        <div className="mkt-features">
          {MK.FEATURES.map((f) => (
            <MK_Card key={f.title} icon={MIcn(f.icon)} title={f.title} desc={f.desc} />
          ))}
        </div>
        <div className="mkt-acss">
          <MK_Badge tone="etch" icon={MIcn('check')}>ACSS v3 &amp; v4</MK_Badge>
          <p className="mkt-acss__note">Automatic.css migrates cleanly — legacy ACSS 3 values are normalised and mapped to the ACSS 4 scale and tokens.</p>
        </div>
      </div>
    </section>
  );
}

function MktBenefits() {
  return (
    <section className="mkt-section mkt-section--alt" id="benefits">
      <div className="mkt-container mkt-benefits">
        <div className="mkt-benefits__main">
          <span className="mkt-eyebrow">Benefits</span>
          <h2 className="mkt-section__title">Why Bricks2Etch exists</h2>
          <p className="mkt-benefits__lead">
            Bricks2Etch is the first and only WordPress plugin built to migrate Bricks Builder sites
            to Etch. Etch does not offer a native Bricks import — <strong>without Bricks2Etch, the only
            path is a manual rebuild</strong> on the Etch site.
          </p>
          <ul className="mkt-checklist">
            <li className="mkt-checklist__item">{MIcn('check')}Purpose-built for this builder pair — one plugin, one workflow.</li>
            <li className="mkt-checklist__item">{MIcn('check')}From global classes and templates to posts, media, fonts, and dynamic data.</li>
            <li className="mkt-checklist__item">{MIcn('check')}Template phase before posts, CSS hygiene, and safeguards for PHP limits.</li>
          </ul>
        </div>
        <div className="mkt-benefits__aside">
          <MK_Callout tone="warning" title="Honest expectations">
            Bricks2Etch saves you from rebuilding everything by hand — but it is not a guarantee of a
            perfect site on the first pass. Unusual setups, heavy custom code, or third-party add-ons
            may need manual review. Always plan time for QA on the Etch site before you call the
            project done.
          </MK_Callout>
        </div>
      </div>
    </section>
  );
}

function MktPricing({ onBuy }) {
  const INCLUDES = [
    'Full Bricks → Etch migration — content, templates, global styles, and structure',
    'Media & attachments handled as part of the migration workflow',
    'Full ACF & Meta Box migration — CPTs, custom fields, options pages',
    'Progress & logging — see what ran and what is left',
    'Idempotent / re-runnable workflows — safer retries on large sites',
    'One payment, LTD — use on unlimited production websites',
  ];
  return (
    <section className="mkt-section" id="pricing">
      <div className="mkt-container">
        <div className="mkt-section__head">
          <span className="mkt-eyebrow">Pricing</span>
          <h2 className="mkt-section__title">Migrate Bricks to Etch — pay once, use unlimited</h2>
          <p className="mkt-section__lead">No subscriptions, no feature tiers — just Bricks2Etch LTD, built for serious migrations.</p>
        </div>
        <div className="mkt-pricing">
          <div className="mkt-price-card">
            <div className="mkt-price-card__top">
              <div>
                <div className="mkt-price-card__name">Bricks2Etch <MK_Badge tone="etch" solid>LTD</MK_Badge></div>
                <p className="mkt-price-card__desc">Pay once and use Bricks2Etch on <strong>unlimited</strong> production websites.</p>
              </div>
              <div className="mkt-price-card__price">
                <span className="mkt-price-card__amount">€99</span>
                <span className="mkt-price-card__per">/ LTD</span>
              </div>
            </div>
            <ul className="mkt-checklist mkt-checklist--tight">
              {INCLUDES.map((t) => <li className="mkt-checklist__item" key={t}>{MIcn('check')}{t}</li>)}
            </ul>
            <MK_Button size="lg" full iconRight={MIcn('arrow-right')} onClick={onBuy}>Buy Bricks2Etch</MK_Button>
            <p className="mkt-price-card__fine">{MIcn('lock')}Secure checkout via SureCart · payments via Mollie</p>
          </div>
          <aside className="mkt-pricing__note">
            <div className="mkt-pricing__note-row">{MIcn('info')}<span>Requires an Etch license on the target site. Licenses at <a href="https://etchwp.com">etchwp.com</a>.</span></div>
            <div className="mkt-pricing__note-row">{MIcn('server')}<span>You need two WordPress installs: a Bricks source and an Etch target.</span></div>
            <div className="mkt-pricing__note-row">{MIcn('git-branch')}<span>Migrate to staging, QA, then go live — your Bricks source stays untouched.</span></div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function MktFaq() {
  const [open, setOpen] = React.useState(0);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [open]);
  return (
    <section className="mkt-section mkt-section--alt" id="faq">
      <div className="mkt-container mkt-faq">
        <div className="mkt-section__head mkt-section__head--left">
          <span className="mkt-eyebrow">FAQ</span>
          <h2 className="mkt-section__title">Got questions? We&rsquo;ve got answers.</h2>
        </div>
        <div className="mkt-faq__list">
          {MK.FAQS.map((item, i) => (
            <div className={`mkt-faq__item${open === i ? ' is-open' : ''}`} key={i}>
              <button className="mkt-faq__q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{item.q}</span>{MIcn(open === i ? 'minus' : 'plus')}
              </button>
              <div className="mkt-faq__a" style={{ maxHeight: open === i ? '320px' : '0' }}><p className="mkt-faq__answer">{item.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MktFooter({ onBuy }) {
  return (
    <footer className="mkt-footer" id="footer">
      <div className="mkt-container mkt-footer__inner">
        <div className="mkt-footer__brand">
          <a className="mkt-brand" href="#top"><img src={ASSET('etch-icon.svg')} alt="" width="28" height="28" style={{borderRadius:'6px'}} /><Wordmark /></a>
          <p className="mkt-footer__tag">The first and only Bricks → Etch migration plugin for WordPress.</p>
          <MK_Button size="sm" iconRight={MIcn('arrow-right')} onClick={onBuy}>Get Bricks2Etch — €99</MK_Button>
        </div>
        <div className="mkt-footer__cols">
          <div className="mkt-footer__col">
            <h4 className="mkt-footer__col-title">Product</h4>
            <a className="mkt-footer__col-link" href="#features">Features</a><a className="mkt-footer__col-link" href="#pricing">Pricing</a><a className="mkt-footer__col-link" href="#faq">FAQ</a><a className="mkt-footer__col-link" onClick={onBuy}>Account</a>
          </div>
          <div className="mkt-footer__col">
            <h4 className="mkt-footer__col-title">Legal</h4>
            <a className="mkt-footer__col-link" href="#">Cancellation &amp; Refund</a><a className="mkt-footer__col-link" href="#">Legal Notice / Imprint</a><a className="mkt-footer__col-link" href="#">Privacy Policy</a><a className="mkt-footer__col-link" href="#">Terms &amp; Conditions</a>
          </div>
          <div className="mkt-footer__col">
            <h4 className="mkt-footer__col-title">Ecosystem</h4>
            <a className="mkt-footer__col-link" href="https://etchwp.com">Etch</a><a className="mkt-footer__col-link" href="https://patterns.etchwp.com">Etch Patterns</a><a className="mkt-footer__col-link" href="https://docs.automaticcss.com">Automatic.css</a>
          </div>
        </div>
      </div>
      <div className="mkt-container mkt-footer__base">
        <span>Copyright © 2026 Bricks2Etch</span>
        <span className="mkt-footer__made">Built for serious WordPress migrations</span>
      </div>
    </footer>
  );
}

function Marketing({ onBuy, theme }) {
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, []);
  return (
    <div className="mkt screen" data-theme={theme === 'light' ? 'light' : undefined}>
      <MktNav onBuy={onBuy} />
      <MktHero onBuy={onBuy} />
      <MktFeatures />
      <HowItWorks />
      <MktBenefits />
      <MktPricing onBuy={onBuy} />
      <MktFaq />
      <MktFooter onBuy={onBuy} />
    </div>
  );
}

/* ---- HOW IT WORKS — live embedded plugin walkthrough ---- */
const HOW_STEPS = [
  { key: 'connect', icon: 'link', label: 'Pair your sites', desc: 'A time-limited, JWT-secured connection between the Bricks source and Etch target.' },
  { key: 'select', icon: 'list-checks', label: 'Select & map', desc: 'Pick content, templates, fields, fonts and media — map each post type to Etch.' },
  { key: 'migrate', icon: 'play', label: 'Run the migration', desc: 'Live progress, phase-by-phase logging, and a re-runnable workflow.' },
  { key: 'post', icon: 'flag-triangle-right', label: 'Review on Etch', desc: 'QA the queued items on the target, then go live with confidence.' },
];

const HOW_DWELL = { connect: 4500, select: 5500, migrate: 8500, post: 5000 };

function HowItWorks() {
  const [active, setActive] = React.useState('connect');
  const [playing, setPlaying] = React.useState(true);
  const frameRef = React.useRef(null);
  const wrapRef = React.useRef(null);
  const pollRef = React.useRef(null);
  const FRAME_W = 1120;
  const FRAME_H = 760;
  const [scale, setScale] = React.useState(0.55);
  const [contentH, setContentH] = React.useState(FRAME_H);
  const post = React.useCallback((screen) => {
    const w = frameRef.current && frameRef.current.contentWindow;
    if (w) w.postMessage({ type: 'efs-goto', screen, side: 'bricks' }, '*');
    // Single source of truth for the preview height: poll the plugin's real
    // content height (same-origin) until it settles, so the box fills to the
    // content exactly — no clip, no void, no message/observer fights.
    if (pollRef.current) clearInterval(pollRef.current);
    let ticks = 0;
    pollRef.current = setInterval(() => {
      ticks += 1;
      try {
        const d = frameRef.current.contentDocument;
        const app = d && d.querySelector('.efs-app');
        if (app && app.offsetHeight) setContentH(Math.max(420, app.offsetHeight));
      } catch (e) {}
      if (ticks >= 16) { clearInterval(pollRef.current); pollRef.current = null; }
    }, 150);
  }, []);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [active, playing]);
  // Fill the window to the WIDTH (no letterbox voids) and let the box height
  // follow the content at that scale. The preview height has a CSS transition,
  // so switching steps glides instead of jumping — and nothing ever scrolls.
  const fit = React.useCallback(() => {
    const el = wrapRef.current; if (!el) return;
    setScale(el.clientWidth / FRAME_W);
  }, []);
  React.useEffect(() => {
    fit();
    const ro = new ResizeObserver(fit);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [fit]);
  React.useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === 'efs-ready') post(active);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [active, post]);
  // auto-play loop — advances through the steps until the user takes over
  React.useEffect(() => {
    if (!playing) return undefined;
    const idx = HOW_STEPS.findIndex((s) => s.key === active);
    const id = setTimeout(() => {
      const next = HOW_STEPS[(idx + 1) % HOW_STEPS.length].key;
      setActive(next); post(next);
    }, HOW_DWELL[active] || 5000);
    return () => clearTimeout(id);
  }, [active, playing, post]);
  const go = (key) => { setPlaying(false); setActive(key); post(key); };

  return (
    <section className="mkt-section mkt-section--alt" id="how">
      <div className="mkt-container">
        <div className="mkt-section__head">
          <span className="mkt-eyebrow">{MIcn('mouse-pointer-click')}How it works</span>
          <h2 className="mkt-section__title">The whole migration, in one guided wizard</h2>
          <p className="mkt-section__lead">This is the actual plugin. It’s playing through the workflow on its own — click any step to take over.</p>
        </div>
        <div className="mkt-how">
          <div className="mkt-how__steps">
            <button className="mkt-how__play" onClick={() => { if (!playing) { post(active); } setPlaying((p) => !p); }}>
              {MIcn(playing ? 'pause' : 'play')}{playing ? 'Auto-playing — pause' : 'Resume auto-play'}
            </button>
            {HOW_STEPS.map((s, i) => (
              <button key={s.key} className={`mkt-howstep${active === s.key ? ' is-on' : ''}`} onClick={() => go(s.key)}>
                <span className="mkt-howstep__num">{i + 1}</span>
                <span className="mkt-howstep__body">
                  <span className="mkt-howstep__label">{MIcn(s.icon)}{s.label}</span>
                  <span className="mkt-howstep__desc">{s.desc}</span>
                </span>
                {active === s.key && playing ? <span className="mkt-howstep__bar" key={`${s.key}-bar`} style={{ animationDuration: `${(HOW_DWELL[s.key] || 5000)}ms` }} /> : null}
              </button>
            ))}
            <a className="mkt-how__open" href="Bricks2Etch%20Plugin%20Redesign.html" target="_blank" rel="noopener">{MIcn('external-link')}Open the full plugin prototype</a>
          </div>
          <div className="mkt-how__frame">
            <div className="mkt-mock__bar">
              <span className="mkt-mock__dot" /><span className="mkt-mock__dot" /><span className="mkt-mock__dot" />
              <span className="mkt-mock__url">{MIcn('lock')}acme-etch.dev/wp-admin/admin.php?page=bricks2etch</span>
            </div>
            <div className="mkt-how__preview" ref={wrapRef} style={{ height: `${Math.round(contentH * scale)}px` }}>
              <iframe ref={frameRef} className="mkt-how__iframe" src="Bricks2Etch%20Plugin%20Redesign.html" title="Bricks2Etch plugin"
                style={{ width: `${FRAME_W}px`, height: '1800px', transform: `translateX(-50%) scale(${scale})` }}
                onLoad={() => post(active)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- CHECKOUT overlay ---- */
function Checkout({ onClose, onComplete }) {
  const [paid, setPaid] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [paid, busy]);

  const pay = () => {
    setBusy(true);
    setTimeout(() => { setBusy(false); setPaid(true); }, 1100);
  };

  return (
    <div className="co-overlay" onClick={onClose}>
      <div className="co-modal" onClick={(e) => e.stopPropagation()}>
        {paid ? (
          <div className="co-success">
            <span className="co-success__icn">{MIcn('check')}</span>
            <h2 className="co-success__title">You&rsquo;re all set</h2>
            <p className="co-success__text">Payment confirmed. Bricks2Etch is now active on your Etch target — your migration key is ready to pair.</p>
            <span className="co-success__key">key · b2e_3f9c0a14d2e8</span>
            <MK_Button size="lg" iconRight={MIcn('arrow-right')} onClick={onComplete}>Open the migration wizard</MK_Button>
          </div>
        ) : (
          <React.Fragment>
            <aside className="co-aside">
              <div className="co-aside__brand"><img src={ASSET('etch-icon.svg')} alt="" width="26" height="26" style={{borderRadius:'6px'}} /><Wordmark /></div>
              <div className="co-line"><span className="co-line__name">Bricks2Etch LTD</span><span className="co-line__price">€99.00</span></div>
              <div className="co-line"><span className="co-line__name" style={{color:'var(--text-muted)'}}>Unlimited production sites</span><span className="co-line__price" style={{color:'var(--text-muted)'}}>included</span></div>
              <div className="co-aside__divider" />
              <div className="co-total"><span className="co-total__label">Total due today</span><span className="co-total__amount">€99</span></div>
              <ul className="co-aside__list">
                <li>{MIcn('badge-check')}One payment — no subscription</li>
                <li>{MIcn('rotate-cw')}Re-runnable on unlimited sites</li>
                <li>{MIcn('shield-check')}14-day refund policy</li>
              </ul>
            </aside>
            <div className="co-main">
              <div className="co-close"><CoClose onClose={onClose} /></div>
              <div className="co-main__head"><h2 className="co-main__title">Checkout</h2><MK_Badge tone="neutral" icon={MIcn('lock')}>SureCart</MK_Badge></div>
              <MK_Input label="Email" defaultValue="tobias@kunze-ritter.de" iconLeft={MIcn('mail')} />
              <MK_Input label="Card number" mono placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" iconLeft={MIcn('credit-card')} />
              <div className="co-row2">
                <MK_Input label="Expiry" mono defaultValue="04 / 29" />
                <MK_Input label="CVC" mono defaultValue="123" />
              </div>
              <MK_Button size="lg" full disabled={busy} iconLeft={busy ? <i data-lucide="loader-circle" className="spin" /> : MIcn('lock')} onClick={pay}>
                {busy ? 'Processing…' : 'Pay €99'}
              </MK_Button>
              <span className="co-paynote">{MIcn('shield-check')}Payments processed by Mollie · this is a prototype — no real charge</span>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

function CoClose({ onClose }) {
  const { IconButton } = window.Bricks2EtchDesignSystem_22a2a0;
  return <IconButton label="Close" variant="plain" onClick={onClose}><i data-lucide="x" /></IconButton>;
}

Object.assign(window, { Marketing, Checkout });
