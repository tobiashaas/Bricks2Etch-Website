/* ============================================================
   Bricks2Etch — Marketing site interactivity (vanilla)
   - FAQ accordion
   - Hero + "How it works" live plugin previews (iframe + postMessage)
   - SureCart-style checkout overlay → full-screen wizard
   Tokens/components: ds-components.js (window.DS); icons: Lucide CDN.
   ============================================================ */
(function () {
  'use strict';

  function icons() { if (window.lucide && lucide.createIcons) lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }
  function post(frame, screen, side) {
    var w = frame && frame.contentWindow;
    if (w) try { w.postMessage({ type: 'efs-goto', screen: screen, side: side || 'bricks' }, '*'); } catch (e) {}
  }

  /* ---------------- FAQ ---------------- */
  (function faq() {
    var list = document.getElementById('faq-list');
    if (!list) return;
    list.addEventListener('click', function (e) {
      var q = e.target.closest && e.target.closest('.mkt-faq__q');
      if (!q) return;
      var item = q.parentNode;
      var open = item.classList.contains('is-open');
      Array.prototype.forEach.call(list.children, function (it) {
        var isThis = it === item && !open;
        it.classList.toggle('is-open', isThis);
        it.querySelector('.mkt-faq__q').setAttribute('aria-expanded', isThis ? 'true' : 'false');
        it.querySelector('.mkt-faq__a').style.maxHeight = isThis ? '320px' : '0';
        var icn = it.querySelector('.mkt-faq__q svg, .mkt-faq__q i');
        if (icn) icn.outerHTML = '<i data-lucide="' + (isThis ? 'minus' : 'plus') + '"></i>';
      });
      icons();
    });
  })();

  /* ---------------- Hero preview ---------------- */
  (function hero() {
    var wrap = document.getElementById('hero-preview');
    var frame = document.getElementById('hero-frame');
    if (!wrap || !frame) return;
    var FRAME_W = 1180, FRAME_H = 768;
    function fit() {
      var scale = wrap.clientWidth / FRAME_W;
      frame.style.transform = 'scale(' + scale + ')';
      wrap.style.height = (FRAME_H * scale) + 'px';
    }
    function drive() { post(frame, 'migrate', 'bricks'); }
    window.addEventListener('message', function (e) {
      if (e.source === frame.contentWindow && e.data && e.data.type === 'efs-ready') drive();
    });
    frame.addEventListener('load', drive);
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(wrap);
    else window.addEventListener('resize', fit);
  })();

  /* ---------------- How it works ---------------- */
  (function how() {
    var steps = document.getElementById('how-steps');
    var wrap = document.getElementById('how-preview');
    var frame = document.getElementById('how-frame');
    var playBtn = document.getElementById('how-play');
    if (!steps || !wrap || !frame) return;

    var STEPS = ['connect', 'select', 'migrate', 'post'];
    var DWELL = { connect: 4500, select: 5500, migrate: 8500, post: 5000 };
    var FRAME_W = 1120;
    var active = 'connect', playing = true, contentH = 760, scale = 0.55, timer = null;

    function fit() { scale = wrap.clientWidth / FRAME_W; applySize(); }
    function applySize() {
      frame.style.width = FRAME_W + 'px';
      frame.style.height = '1800px';
      frame.style.transform = 'translateX(-50%) scale(' + scale + ')';
      wrap.style.height = Math.round(contentH * scale) + 'px';
    }
    function paintSteps() {
      Array.prototype.forEach.call(steps.querySelectorAll('.mkt-howstep'), function (b) {
        var on = b.getAttribute('data-step') === active;
        b.classList.toggle('is-on', on);
        var bar = b.querySelector('.mkt-howstep__bar');
        if (on && playing) {
          if (!bar) { bar = document.createElement('span'); bar.className = 'mkt-howstep__bar'; b.appendChild(bar); }
          bar.style.animationDuration = (DWELL[active] || 5000) + 'ms';
        } else if (bar) { bar.remove(); }
      });
      if (playBtn) {
        var pi = playBtn.querySelector('svg, i');
        if (pi) pi.outerHTML = '<i data-lucide="' + (playing ? 'pause' : 'play') + '"></i>';
        var ps = playBtn.querySelector('span');
        if (ps) ps.textContent = playing ? 'Auto-playing — pause' : 'Resume auto-play';
        icons();
      }
    }
    function go(step) { active = step; post(frame, step, 'bricks'); paintSteps(); schedule(); }
    function schedule() {
      if (timer) clearTimeout(timer);
      if (!playing) return;
      timer = setTimeout(function () {
        var idx = STEPS.indexOf(active);
        go(STEPS[(idx + 1) % STEPS.length]);
      }, DWELL[active] || 5000);
    }

    steps.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.mkt-howstep');
      if (b) { playing = false; go(b.getAttribute('data-step')); return; }
      if (e.target.closest && e.target.closest('#how-play')) {
        playing = !playing;
        if (playing) post(frame, active, 'bricks');
        paintSteps(); schedule();
      }
    });

    window.addEventListener('message', function (e) {
      if (e.source !== frame.contentWindow || !e.data) return;
      if (e.data.type === 'efs-ready') post(frame, active, 'bricks');
      if (e.data.type === 'efs-height' && e.data.height) { contentH = Math.max(420, e.data.height); applySize(); }
    });
    frame.addEventListener('load', function () { post(frame, active, 'bricks'); });

    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(wrap);
    else window.addEventListener('resize', fit);
    paintSteps();
    schedule();
  })();

  /* ---------------- Checkout overlay + full-screen wizard ---------------- */
  (function checkout() {
    var root = document.getElementById('overlay-root');
    var DS = window.DS;
    var wordmark = '<span class="mkt-wordmark">Bricks<em>2</em>Etch</span>';

    function open() { root.innerHTML = checkoutHTML(false, false); icons(); }
    function close() { root.innerHTML = ''; }

    function checkoutHTML(paid, busy) {
      if (paid) {
        return '<div class="co-overlay" data-close><div class="co-modal" data-stop><div class="co-success">' +
          '<span class="co-success__icn"><i data-lucide="check"></i></span>' +
          '<h2 class="co-success__title">You’re all set</h2>' +
          '<p class="co-success__text">Payment confirmed. Bricks2Etch is now active on your Etch target — your migration key is ready to pair.</p>' +
          '<span class="co-success__key">key · b2e_3f9c0a14d2e8</span>' +
          DS.btn({ size: 'lg', iconRight: DS.icon('arrow-right'), text: 'Open the migration wizard', attrs: { 'data-act': 'openwizard' } }) +
          '</div></div></div>';
      }
      return '<div class="co-overlay" data-close><div class="co-modal" data-stop>' +
        '<aside class="co-aside"><div class="co-aside__brand"><img src="assets/img/etch-icon.svg" alt="" width="26" height="26" style="border-radius:6px">' + wordmark + '</div>' +
        '<div class="co-line"><span class="co-line__name">Bricks2Etch LTD</span><span class="co-line__price">€99.00</span></div>' +
        '<div class="co-line"><span class="co-line__name" style="color:var(--text-muted)">Unlimited production sites</span><span class="co-line__price" style="color:var(--text-muted)">included</span></div>' +
        '<div class="co-aside__divider"></div>' +
        '<div class="co-total"><span class="co-total__label">Total due today</span><span class="co-total__amount">€99</span></div>' +
        '<ul class="co-aside__list"><li><i data-lucide="badge-check"></i>One payment — no subscription</li><li><i data-lucide="rotate-cw"></i>Re-runnable on unlimited sites</li><li><i data-lucide="shield-check"></i>14-day refund policy</li></ul></aside>' +
        '<div class="co-main"><div class="co-close">' + DS.iconBtn({ label: 'Close', variant: 'plain', children: DS.icon('x'), attrs: { 'data-close': '1' } }) + '</div>' +
        '<div class="co-main__head"><h2 class="co-main__title">Checkout</h2>' + DS.badge({ tone: 'neutral', icon: DS.icon('lock'), text: 'SureCart' }) + '</div>' +
        DS.input({ label: 'Email', value: 'tobias@kunze-ritter.de', iconLeft: DS.icon('mail') }) +
        DS.input({ label: 'Card number', mono: true, placeholder: '4242 4242 4242 4242', value: '4242 4242 4242 4242', iconLeft: DS.icon('credit-card') }) +
        '<div class="co-row2">' + DS.input({ label: 'Expiry', mono: true, value: '04 / 29' }) + DS.input({ label: 'CVC', mono: true, value: '123' }) + '</div>' +
        DS.btn({ size: 'lg', full: true, disabled: busy, iconLeft: busy ? DS.icon('loader-circle', 'spin') : DS.icon('lock'), text: busy ? 'Processing…' : 'Pay €99', attrs: { 'data-act': 'pay' } }) +
        '<span class="co-paynote"><i data-lucide="shield-check"></i>Payments processed by Mollie · this is a prototype — no real charge</span>' +
        '</div></div></div>';
    }

    function pluginFullHTML() {
      return '<div class="pluginfull screen"><div class="pluginfull__bar">' +
        '<button class="pluginfull__back" data-act="exitwizard"><i data-lucide="arrow-left"></i>Back to site</button>' +
        '<span class="pluginfull__url"><i data-lucide="lock"></i>acme-etch.dev/wp-admin/admin.php?page=bricks2etch</span>' +
        '<a class="pluginfull__open" href="plugin.html" target="_blank" rel="noopener"><i data-lucide="external-link"></i>Open standalone</a></div>' +
        '<iframe class="pluginfull__frame" id="pluginfull-frame" src="plugin.html" title="Bricks2Etch plugin"></iframe></div>';
    }

    // expose for trigger buttons
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest && e.target.closest('[data-checkout]');
      if (trigger) { e.preventDefault(); open(); return; }
    });

    root.addEventListener('click', function (e) {
      var actEl = e.target.closest && e.target.closest('[data-act]');
      var act = actEl && actEl.getAttribute('data-act');
      if (act === 'pay') {
        root.innerHTML = checkoutHTML(false, true); icons();
        setTimeout(function () { root.innerHTML = checkoutHTML(true, false); icons(); }, 1100);
        return;
      }
      if (act === 'openwizard') {
        root.innerHTML = pluginFullHTML(); icons();
        var f = document.getElementById('pluginfull-frame');
        if (f) f.addEventListener('load', function () { post(f, 'connect', 'bricks'); });
        return;
      }
      if (act === 'exitwizard') { close(); return; }
      // close affordances: the X button or the backdrop itself
      if ((actEl && actEl.hasAttribute('data-close')) || (e.target.classList && e.target.classList.contains('co-overlay'))) {
        if (!root.querySelector('.pluginfull')) close();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.querySelector('.co-overlay')) close();
    });
  })();

  icons();
})();
