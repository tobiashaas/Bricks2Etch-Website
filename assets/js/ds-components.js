/* ============================================================
   Bricks2Etch — Design System components (vanilla)
   HTML-string builders that mirror the design-system React
   components 1:1 (same markup + .b2e-* classes as ds.css).
   Icons render as <i data-lucide="…">; call DS.icons() after
   injecting markup to swap them for inline SVG (Lucide CDN).
   ============================================================ */
(function () {
  'use strict';

  /** Escape text for safe interpolation into HTML. */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** A Lucide icon placeholder. `cls` adds a class (e.g. 'spin'). */
  function icon(name, cls) {
    return '<i data-lucide="' + esc(name) + '"' + (cls ? ' class="' + esc(cls) + '"' : '') + '></i>';
  }

  /** Serialise an attributes object to an HTML attribute string. */
  function attrs(obj) {
    if (!obj) return '';
    return Object.keys(obj).map(function (k) {
      var v = obj[k];
      if (v === false || v == null) return '';
      if (v === true) return ' ' + k;
      return ' ' + k + '="' + esc(v) + '"';
    }).join('');
  }

  var cx = function () {
    return Array.prototype.filter.call(arguments, Boolean).join(' ');
  };

  var _uid = 0;

  /* ---- Button ---- */
  function btn(o) {
    o = o || {};
    var cls = cx('b2e-btn', 'b2e-btn--' + (o.variant || 'primary'), 'b2e-btn--' + (o.size || 'md'),
      o.full ? 'b2e-btn--full' : '', o.className);
    var inner = (o.iconLeft ? '<span class="b2e-btn__icon">' + o.iconLeft + '</span>' : '') +
      (o.text != null ? '<span>' + (o.html ? o.text : esc(o.text)) + '</span>' : '') +
      (o.iconRight ? '<span class="b2e-btn__icon">' + o.iconRight + '</span>' : '');
    if (o.as === 'a') {
      return '<a class="' + cls + '"' + attrs(o.attrs) + (o.href ? ' href="' + esc(o.href) + '"' : '') +
        (o.disabled ? ' aria-disabled="true"' : '') + '>' + inner + '</a>';
    }
    return '<button class="' + cls + '" type="' + (o.type || 'button') + '"' +
      (o.disabled ? ' disabled' : '') + attrs(o.attrs) + '>' + inner + '</button>';
  }

  /* ---- IconButton ---- */
  function iconBtn(o) {
    o = o || {};
    var cls = cx('b2e-iconbtn', (o.variant && o.variant !== 'plain') ? 'b2e-iconbtn--' + o.variant : '',
      'b2e-iconbtn--' + (o.size || 'md'), o.className);
    return '<button class="' + cls + '" type="button" aria-label="' + esc(o.label || '') + '" title="' +
      esc(o.label || '') + '"' + (o.disabled ? ' disabled' : '') + attrs(o.attrs) + '>' + (o.children || '') + '</button>';
  }

  /* ---- Badge ---- */
  function badge(o) {
    o = o || {};
    var cls = cx('b2e-badge', 'b2e-badge--' + (o.tone || 'neutral'), 'b2e-badge--' + (o.size || 'sm'),
      o.solid ? 'b2e-badge--solid' : '', o.className);
    return '<span class="' + cls + '"' + attrs(o.attrs) + '>' +
      (o.dot ? '<span class="b2e-badge__dot"></span>' : '') +
      (o.icon || '') + (o.html ? o.text : esc(o.text != null ? o.text : '')) + '</span>';
  }

  /* ---- Callout ---- */
  function callout(o) {
    o = o || {};
    var DEFAULT_ICON = { info: 'info', success: 'circle-check', warning: 'triangle-alert', danger: 'circle-x', source: 'square', neutral: 'info' };
    var iconNode = o.icon !== undefined ? o.icon : icon(DEFAULT_ICON[o.tone || 'info']);
    return '<div class="' + cx('b2e-callout', 'b2e-callout--' + (o.tone || 'info'), o.className) + '">' +
      (iconNode ? '<span class="b2e-callout__icon">' + iconNode + '</span>' : '') +
      '<div class="b2e-callout__body">' +
      (o.title ? '<div class="b2e-callout__title">' + esc(o.title) + '</div>' : '') +
      (o.body != null ? '<div class="b2e-callout__text">' + o.body + '</div>' : '') +
      '</div></div>';
  }

  /* ---- ProgressBar ---- */
  function progress(o) {
    o = o || {};
    var max = o.max || 100;
    var pct = Math.max(0, Math.min(100, (o.value || 0) / max * 100));
    var toneCls = o.tone === 'source' ? 'b2e-progress--source' : o.tone === 'arc' ? 'b2e-progress--arc' : '';
    var showValue = o.showValue !== false;
    var head = (o.label || showValue)
      ? '<div class="b2e-progress__head">' +
        (o.label ? '<span class="b2e-progress__label">' + esc(o.label) + '</span>' : '<span></span>') +
        (showValue && !o.indeterminate ? '<span class="b2e-progress__value">' + esc(o.valueText || (Math.round(pct) + '%')) + '</span>' : '') +
        '</div>'
      : '';
    return '<div class="' + cx('b2e-progress', toneCls, o.size === 'lg' ? 'b2e-progress--lg' : '',
      o.indeterminate ? 'b2e-progress--indeterminate' : '', o.className) + '">' + head +
      '<div class="b2e-progress__track" role="progressbar" aria-valuemin="0" aria-valuemax="100"' +
      (o.indeterminate ? '' : ' aria-valuenow="' + Math.round(pct) + '"') + '>' +
      '<div class="b2e-progress__fill"' + (o.indeterminate ? '' : ' style="width:' + pct + '%"') + '></div></div></div>';
  }

  /* ---- Input ---- */
  function input(o) {
    o = o || {};
    var fieldId = o.id || (o.label ? 'b2e-' + o.label.replace(/\s+/g, '-').toLowerCase() : 'b2e-f' + (++_uid));
    var boxCls = cx('b2e-input', (o.size && o.size !== 'md') ? 'b2e-input--' + o.size : '',
      o.error ? 'b2e-input--error' : '', o.disabled ? 'b2e-input--disabled' : '', o.mono ? 'b2e-input--mono' : '');
    var inputAttrs = { id: fieldId, name: o.name || fieldId, type: o.type || 'text', value: o.value, placeholder: o.placeholder,
      readonly: o.readOnly, disabled: o.disabled, 'aria-invalid': o.error ? 'true' : null };
    if (o.inputAttrs) Object.assign(inputAttrs, o.inputAttrs);
    return '<div class="' + cx('b2e-field', o.className) + '">' +
      (o.label ? '<label class="b2e-field__label" for="' + esc(fieldId) + '">' + esc(o.label) +
        (o.required ? '<span class="req">*</span>' : '') + '</label>' : '') +
      '<div class="' + boxCls + '">' + (o.iconLeft || '') +
      '<input' + attrs(inputAttrs) + '>' +
      (o.affix ? '<span class="b2e-input__affix">' + esc(o.affix) + '</span>' : '') + '</div>' +
      (o.error ? '<span class="b2e-field__hint b2e-field__hint--error">' + esc(o.error) + '</span>'
        : o.hint ? '<span class="b2e-field__hint">' + esc(o.hint) + '</span>' : '') + '</div>';
  }

  /* ---- Select ---- */
  function select(o) {
    o = o || {};
    var fieldId = o.id || (o.label ? 'b2e-sel-' + o.label.replace(/\s+/g, '-').toLowerCase() : undefined);
    var opts = (o.options || []).map(function (op) {
      var value = typeof op === 'string' ? op : op.value;
      var text = typeof op === 'string' ? op : op.label;
      return '<option value="' + esc(value) + '"' + (o.value === value ? ' selected' : '') + '>' + esc(text) + '</option>';
    }).join('');
    return '<div class="' + cx('b2e-select', o.size === 'sm' ? 'b2e-select--sm' : '', o.className) + '">' +
      (o.label ? '<label class="b2e-select__label" for="' + esc(fieldId) + '">' + esc(o.label) + '</label>' : '') +
      '<div class="b2e-select__wrap"><select id="' + esc(fieldId) + '"' + attrs(o.attrs) + '>' + opts + '</select>' +
      '<span class="b2e-select__chev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></div>' +
      (o.hint ? '<span class="b2e-select__hint">' + esc(o.hint) + '</span>' : '') + '</div>';
  }

  /* ---- Switch ---- */
  function toggle(o) {
    o = o || {};
    var cls = cx('b2e-switch', o.size === 'sm' ? 'b2e-switch--sm' : '', o.disabled ? 'b2e-switch--disabled' : '', o.className);
    return '<label class="' + cls + '">' +
      '<input type="checkbox" role="switch"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + attrs(o.attrs) + '>' +
      '<span class="b2e-switch__track"><span class="b2e-switch__thumb"></span></span>' +
      (o.label ? '<span class="b2e-switch__label">' + esc(o.label) + '</span>' : '') + '</label>';
  }

  /* ---- Checkbox ---- */
  function checkbox(o) {
    o = o || {};
    var cls = cx('b2e-check', o.disabled ? 'b2e-check--disabled' : '', o.className);
    var mark = o.indeterminate
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M5 12h14"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    return '<label class="' + cls + '">' +
      '<input type="checkbox"' + (o.checked ? ' checked' : '') + (o.disabled ? ' disabled' : '') + attrs(o.attrs) + '>' +
      '<span class="b2e-check__box">' + mark + '</span>' +
      (o.label || o.description ? '<span class="b2e-check__text">' +
        (o.label ? '<span class="b2e-check__label">' + esc(o.label) + '</span>' : '') +
        (o.description ? '<span class="b2e-check__desc">' + esc(o.description) + '</span>' : '') + '</span>' : '') +
      '</label>';
  }

  /* ---- MappingRow ---- */
  var STATUS_LABEL = { ready: 'Ready', mapped: 'Mapped', review: 'Needs review', excluded: 'Excluded' };
  function mapRow(o) {
    o = o || {};
    var status = o.status || 'ready';
    var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
    return '<div class="' + cx('b2e-maprow', status === 'excluded' ? 'b2e-maprow--excluded' : '', o.className) + '">' +
      '<span>' + (o.control || '') + '</span>' +
      '<span class="b2e-maprow__item">' + (o.icon ? '<span class="b2e-maprow__icn">' + o.icon + '</span>' : '') +
      '<span class="b2e-maprow__name">' + esc(o.source) + '</span>' +
      (o.sourceType ? '<span class="b2e-maprow__type">' + esc(o.sourceType) + '</span>' : '') + '</span>' +
      '<span class="b2e-maprow__arrow">' + arrow + '</span>' +
      '<span class="b2e-maprow__item"><span class="b2e-maprow__name">' + esc(o.target) + '</span></span>' +
      '<span class="b2e-maprow__status b2e-maprow__status--' + status + '"><span class="b2e-maprow__dot"></span>' +
      STATUS_LABEL[status] + '</span></div>';
  }

  /* ---- PairBadge ---- */
  function pairBadge(o) {
    o = o || {};
    var arc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>';
    var paired = (o.status || 'paired') === 'paired';
    return '<div class="' + cx('b2e-pair', o.className) + '">' +
      '<div class="b2e-pair__node"><span class="b2e-pair__badge b2e-pair__badge--source">B</span>' +
      '<span class="b2e-pair__meta"><span class="b2e-pair__role b2e-pair__role--source">Bricks source</span>' +
      '<span class="b2e-pair__url">' + esc(o.sourceUrl || 'bricks.example.com') + '</span></span></div>' +
      '<div class="b2e-pair__arc">' + arc + '</div>' +
      '<div class="b2e-pair__node"><span class="b2e-pair__badge b2e-pair__badge--target">E</span>' +
      '<span class="b2e-pair__meta"><span class="b2e-pair__role b2e-pair__role--target">Etch target</span>' +
      '<span class="b2e-pair__url">' + esc(o.targetUrl || 'etch.example.com') + '</span></span></div>' +
      (paired ? '<span class="b2e-pair__status b2e-pair__status--ok"><span class="b2e-pair__dot"></span>Paired</span>'
        : '<span class="b2e-pair__status b2e-pair__status--off"><span class="b2e-pair__dot"></span>Not paired</span>') + '</div>';
  }

  /** Render all Lucide icon placeholders inside `root` (or document). */
  function icons(root) {
    if (window.lucide && lucide.createIcons) {
      lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
    }
  }

  window.DS = {
    esc: esc, icon: icon, attrs: attrs, cx: cx,
    btn: btn, iconBtn: iconBtn, badge: badge, callout: callout, progress: progress,
    input: input, select: select, toggle: toggle, checkbox: checkbox,
    mapRow: mapRow, pairBadge: pairBadge, icons: icons,
  };
})();
