/* @ds-bundle: {"format":3,"namespace":"Bricks2EtchDesignSystem_22a2a0","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Callout","sourcePath":"components/feedback/Callout.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"MappingRow","sourcePath":"components/migration/MappingRow.jsx"},{"name":"PairBadge","sourcePath":"components/migration/PairBadge.jsx"},{"name":"StepRail","sourcePath":"components/migration/StepRail.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"09805a88562a","components/core/Button.jsx":"15ffa204bdd7","components/core/Card.jsx":"99238b9c6a31","components/core/IconButton.jsx":"764b47f8c806","components/feedback/Callout.jsx":"b2aaa1d72611","components/feedback/ProgressBar.jsx":"f0f59f02ac5c","components/forms/Checkbox.jsx":"698ab29b2d4f","components/forms/Input.jsx":"7003a670597d","components/forms/Select.jsx":"3b574c83b784","components/forms/Switch.jsx":"4617f024e58e","components/migration/MappingRow.jsx":"0ce0fdb3f5cb","components/migration/PairBadge.jsx":"fafd62ada690","components/migration/StepRail.jsx":"9d04a0dbe0c7","ui_kits/marketing/Benefits.jsx":"fbf5d08f911a","ui_kits/marketing/Faq.jsx":"97c423b82d75","ui_kits/marketing/Features.jsx":"e1d50049730b","ui_kits/marketing/Footer.jsx":"293dab50bc8f","ui_kits/marketing/Hero.jsx":"d5cf775ebee8","ui_kits/marketing/Nav.jsx":"32410d4b2760","ui_kits/marketing/Pricing.jsx":"0b3b02f41946","ui_kits/wizard/StepOptions.jsx":"a8c6f49aa1cd","ui_kits/wizard/StepPair.jsx":"4ef23e0435e0","ui_kits/wizard/StepRun.jsx":"1b5f1d1c7e8e","ui_kits/wizard/StepSelect.jsx":"c07c244912c5","ui_kits/wizard/Wizard.jsx":"144a415107a3","ui_kits/wizard/WpChrome.jsx":"adc79fc17330"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.Bricks2EtchDesignSystem_22a2a0 = window.Bricks2EtchDesignSystem_22a2a0 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-badge {
  display: inline-flex; align-items: center; gap: var(--space-1);
  font-family: var(--font-sans); font-weight: var(--weight-semibold);
  font-size: var(--text-xs); line-height: 1; letter-spacing: 0.01em;
  padding: 4px 8px; border-radius: var(--radius-pill);
  border: 1px solid transparent; white-space: nowrap;
}
.b2e-badge--md { font-size: var(--text-sm); padding: 5px 10px; }
.b2e-badge__dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.b2e-badge svg { width: 13px; height: 13px; }
.b2e-badge--neutral { background: var(--bg-muted); color: var(--text-body); border-color: var(--border-default); }
.b2e-badge--etch    { background: var(--accent-subtle); color: var(--accent-ink); border-color: var(--accent-border); }
.b2e-badge--source  { background: var(--source-subtle); color: var(--source-ink); border-color: var(--source-border); }
.b2e-badge--success { background: var(--success-subtle); color: var(--success); border-color: color-mix(in oklch, var(--success) 32%, transparent); }
.b2e-badge--warning { background: var(--warning-subtle); color: var(--warning); border-color: color-mix(in oklch, var(--warning) 32%, transparent); }
.b2e-badge--danger  { background: var(--danger-subtle); color: var(--danger); border-color: color-mix(in oklch, var(--danger) 30%, transparent); }
.b2e-badge--info    { background: var(--info-subtle); color: var(--info); border-color: color-mix(in oklch, var(--info) 30%, transparent); }
.b2e-badge--solid.b2e-badge--etch    { background: var(--accent); color: var(--accent-fg); border-color: transparent; }
.b2e-badge--solid.b2e-badge--source  { background: var(--source); color: var(--efs-black); border-color: transparent; }
.b2e-badge--solid.b2e-badge--danger  { background: var(--danger); color: #fff; border-color: transparent; }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-badge-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-badge-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Compact status / category chip. Tones map to the brand & status palette. */
function Badge({
  tone = 'neutral',
  size = 'sm',
  solid = false,
  dot = false,
  icon,
  className = '',
  children,
  ...rest
}) {
  const cls = ['b2e-badge', `b2e-badge--${tone}`, `b2e-badge--${size}`, solid ? 'b2e-badge--solid' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-badge__dot"
  }) : null, icon || null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-btn {
  --_bg: var(--accent); --_fg: var(--accent-fg); --_bd: transparent; --_bgh: var(--accent-hover); --_bga: var(--accent-active);
  display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
  font-family: var(--font-sans); font-weight: var(--weight-semibold); white-space: nowrap;
  border: 1px solid var(--_bd); border-radius: var(--radius-md); cursor: pointer;
  background: var(--_bg); color: var(--_fg); text-decoration: none;
  transition: background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out);
  line-height: 1; user-select: none;
}
.b2e-btn:hover { background: var(--_bgh); text-decoration: none; }
.b2e-btn:active { background: var(--_bga); transform: translateY(0.5px); }
.b2e-btn:focus-visible { outline: none; box-shadow: var(--focus-ring); }
.b2e-btn[disabled], .b2e-btn[aria-disabled="true"] { opacity: 0.45; cursor: not-allowed; pointer-events: none; }
.b2e-btn--sm { font-size: var(--text-sm); padding: 0 var(--space-3); height: 32px; }
.b2e-btn--md { font-size: var(--text-md); padding: 0 var(--space-4); height: 40px; }
.b2e-btn--lg { font-size: var(--text-lg); padding: 0 var(--space-6); height: 48px; border-radius: var(--radius-lg); }
.b2e-btn--full { width: 100%; }
.b2e-btn--secondary { --_bg: var(--surface-card); --_fg: var(--text-strong); --_bd: var(--border-strong); --_bgh: var(--bg-subtle); --_bga: var(--bg-muted); }
.b2e-btn--secondary:hover { border-color: var(--border-strong); }
.b2e-btn--ghost { --_bg: transparent; --_fg: var(--text-body); --_bd: transparent; --_bgh: var(--bg-subtle); --_bga: var(--bg-muted); }
.b2e-btn--danger { --_bg: var(--danger); --_fg: #fff; --_bgh: var(--efs-danger-hover); --_bga: var(--efs-danger-hover); }
.b2e-btn--source { --_bg: var(--source); --_fg: var(--efs-black); --_bgh: var(--source-ink); --_bga: var(--source-ink); }
.b2e-btn__icon { display: inline-flex; align-items: center; justify-content: center; }
.b2e-btn__icon svg { width: 1.15em; height: 1.15em; display: block; }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-btn-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-btn-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Primary action button. Variants map to the brand: primary = Etch emerald,
 * source = Bricks amber (use only for source-side actions), plus secondary / ghost / danger.
 */
function Button({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  full = false,
  disabled = false,
  as = 'button',
  href,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const cls = ['b2e-btn', `b2e-btn--${variant}`, `b2e-btn--${size}`, full ? 'b2e-btn--full' : '', className].filter(Boolean).join(' ');
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, iconLeft ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-btn__icon"
  }, iconLeft) : null, children ? /*#__PURE__*/React.createElement("span", null, children) : null, iconRight ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-btn__icon"
  }, iconRight) : null);
  if (as === 'a') {
    return /*#__PURE__*/React.createElement("a", _extends({
      className: cls,
      href: href,
      "aria-disabled": disabled || undefined
    }, rest), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    type: type,
    disabled: disabled
  }, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-card {
  background: var(--surface-card); border: 1px solid var(--border-default);
  border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);
  overflow: hidden; display: flex; flex-direction: column;
}
.b2e-card--flat { box-shadow: none; }
.b2e-card--raised { box-shadow: var(--shadow-md); }
.b2e-card--interactive { transition: box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out); cursor: pointer; }
.b2e-card--interactive:hover { box-shadow: var(--shadow-md); border-color: var(--border-strong); transform: translateY(-1px); }
.b2e-card__media { display: block; width: 100%; }
.b2e-card__media img { display: block; width: 100%; height: 100%; object-fit: cover; }
.b2e-card__body { padding: var(--space-5) var(--space-5); display: flex; flex-direction: column; gap: var(--space-2); }
.b2e-card--pad-sm .b2e-card__body { padding: var(--space-4); }
.b2e-card--pad-lg .b2e-card__body { padding: var(--space-6) var(--space-6); }
.b2e-card__eyebrow { font-family: var(--font-sans); font-size: var(--text-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--tracking-caps); color: var(--accent); }
.b2e-card__title { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 600; color: var(--text-strong); letter-spacing: var(--tracking-tight); margin: 0; }
.b2e-card__desc { font-size: var(--text-md); color: var(--text-muted); margin: 0; }
.b2e-card__icon { width: 40px; height: 40px; border-radius: var(--radius-md); display: inline-flex; align-items: center; justify-content: center; background: var(--accent-subtle); color: var(--accent); margin-bottom: var(--space-1); }
.b2e-card__icon svg { width: 21px; height: 21px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-card-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-card-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Surface container. Compose freely, or pass shorthand eyebrow/title/desc/icon. */
function Card({
  elevation = 'default',
  padding = 'md',
  interactive = false,
  media,
  icon,
  eyebrow,
  title,
  desc,
  footer,
  className = '',
  children,
  ...rest
}) {
  const cls = ['b2e-card', elevation === 'flat' ? 'b2e-card--flat' : '', elevation === 'raised' ? 'b2e-card--raised' : '', interactive ? 'b2e-card--interactive' : '', padding === 'sm' ? 'b2e-card--pad-sm' : '', padding === 'lg' ? 'b2e-card--pad-lg' : '', className].filter(Boolean).join(' ');
  const hasShorthand = icon || eyebrow || title || desc || footer;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), media ? /*#__PURE__*/React.createElement("div", {
    className: "b2e-card__media"
  }, media) : null, hasShorthand ? /*#__PURE__*/React.createElement("div", {
    className: "b2e-card__body"
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-card__icon"
  }, icon) : null, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-card__eyebrow"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    className: "b2e-card__title"
  }, title) : null, desc ? /*#__PURE__*/React.createElement("p", {
    className: "b2e-card__desc"
  }, desc) : null, children, footer) : children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-iconbtn {
  display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid transparent; border-radius: var(--radius-md);
  background: transparent; color: var(--text-muted); cursor: pointer;
  transition: background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.b2e-iconbtn:hover { background: var(--bg-subtle); color: var(--text-strong); }
.b2e-iconbtn:active { background: var(--bg-muted); }
.b2e-iconbtn:focus-visible { outline: none; box-shadow: var(--focus-ring); }
.b2e-iconbtn[disabled] { opacity: 0.45; cursor: not-allowed; pointer-events: none; }
.b2e-iconbtn--solid { background: var(--accent); color: var(--accent-fg); }
.b2e-iconbtn--solid:hover { background: var(--accent-hover); color: var(--accent-fg); }
.b2e-iconbtn--outline { border-color: var(--border-default); color: var(--text-body); }
.b2e-iconbtn--outline:hover { border-color: var(--border-strong); }
.b2e-iconbtn--sm { width: 32px; height: 32px; }
.b2e-iconbtn--md { width: 40px; height: 40px; }
.b2e-iconbtn--lg { width: 48px; height: 48px; }
.b2e-iconbtn svg { width: 1.2em; height: 1.2em; display: block; }
.b2e-iconbtn--sm svg { font-size: 16px; } .b2e-iconbtn--md svg { font-size: 19px; } .b2e-iconbtn--lg svg { font-size: 22px; }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-iconbtn-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-iconbtn-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Square icon-only button — toolbar actions, row controls, close affordances. */
function IconButton({
  variant = 'plain',
  size = 'md',
  label,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const cls = ['b2e-iconbtn', variant !== 'plain' ? `b2e-iconbtn--${variant}` : '', `b2e-iconbtn--${size}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-callout {
  display: flex; gap: var(--space-3); padding: var(--space-4);
  border-radius: var(--radius-lg); border: 1px solid var(--_bd, var(--border-default));
  background: var(--_bg, var(--bg-subtle)); font-family: var(--font-sans);
}
.b2e-callout__icon { flex: none; color: var(--_ac, var(--text-muted)); margin-top: 1px; }
.b2e-callout__icon svg { width: 19px; height: 19px; }
.b2e-callout__body { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.b2e-callout__title { font-size: var(--text-md); font-weight: 600; color: var(--text-strong); }
.b2e-callout__text { font-size: var(--text-sm); color: var(--text-body); line-height: 1.5; }
.b2e-callout__text a { color: var(--_ac); }
.b2e-callout--info    { --_bg: var(--info-subtle);    --_bd: color-mix(in oklab, var(--info) 26%, transparent);    --_ac: var(--info); }
.b2e-callout--success { --_bg: var(--success-subtle); --_bd: color-mix(in oklab, var(--success) 26%, transparent); --_ac: var(--success); }
.b2e-callout--warning { --_bg: var(--warning-subtle); --_bd: color-mix(in oklab, var(--warning) 30%, transparent); --_ac: var(--warning); }
.b2e-callout--danger  { --_bg: var(--danger-subtle);  --_bd: color-mix(in oklab, var(--danger) 28%, transparent);  --_ac: var(--danger); }
.b2e-callout--source  { --_bg: var(--source-subtle);  --_bd: var(--source-border);  --_ac: var(--source-ink); }
.b2e-callout--neutral { --_bg: var(--bg-subtle); --_bd: var(--border-default); --_ac: var(--text-muted); }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-callout-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-callout-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const DEFAULT_ICON = {
  info: 'info',
  success: 'circle-check',
  warning: 'triangle-alert',
  danger: 'circle-x',
  source: 'square',
  neutral: 'info'
};

/** Inline notice / alert. The brand uses `warning` for honest-expectations copy. */
function Callout({
  tone = 'info',
  title,
  icon,
  className = '',
  children,
  ...rest
}) {
  const iconNode = icon !== undefined ? icon : /*#__PURE__*/React.createElement("i", {
    "data-lucide": DEFAULT_ICON[tone]
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['b2e-callout', `b2e-callout--${tone}`, className].filter(Boolean).join(' ')
  }, rest), iconNode ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-callout__icon"
  }, iconNode) : null, /*#__PURE__*/React.createElement("div", {
    className: "b2e-callout__body"
  }, title ? /*#__PURE__*/React.createElement("div", {
    className: "b2e-callout__title"
  }, title) : null, children ? /*#__PURE__*/React.createElement("div", {
    className: "b2e-callout__text"
  }, children) : null));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Callout.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-progress { display: flex; flex-direction: column; gap: 7px; font-family: var(--font-sans); }
.b2e-progress__head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--space-3); }
.b2e-progress__label { font-size: var(--text-sm); font-weight: 600; color: var(--text-strong); }
.b2e-progress__value { font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-muted); }
.b2e-progress__track {
  height: 8px; border-radius: var(--radius-pill); background: var(--bg-muted);
  overflow: hidden; position: relative;
}
.b2e-progress--lg .b2e-progress__track { height: 12px; }
.b2e-progress__fill {
  height: 100%; border-radius: var(--radius-pill); background: var(--accent);
  transition: width var(--dur-slow) var(--ease-out);
}
.b2e-progress--source .b2e-progress__fill { background: var(--source); }
.b2e-progress--arc .b2e-progress__fill { background: linear-gradient(90deg, var(--source), var(--accent)); }
.b2e-progress--indeterminate .b2e-progress__fill {
  width: 35% !important; position: absolute; animation: b2e-indet 1.3s var(--ease-in-out) infinite;
}
@keyframes b2e-indet { 0% { left: -35%; } 100% { left: 100%; } }
@media (prefers-reduced-motion: reduce) { .b2e-progress--indeterminate .b2e-progress__fill { animation: none; left: 0; width: 100% !important; } }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-progress-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-progress-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Determinate (or indeterminate) progress bar for migration phases. */
function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = true,
  valueText,
  tone = 'etch',
  size = 'md',
  indeterminate = false,
  className = '',
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value / max * 100));
  const toneCls = tone === 'source' ? 'b2e-progress--source' : tone === 'arc' ? 'b2e-progress--arc' : '';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['b2e-progress', toneCls, size === 'lg' ? 'b2e-progress--lg' : '', indeterminate ? 'b2e-progress--indeterminate' : '', className].filter(Boolean).join(' ')
  }, rest), label || showValue ? /*#__PURE__*/React.createElement("div", {
    className: "b2e-progress__head"
  }, label ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-progress__label"
  }, label) : /*#__PURE__*/React.createElement("span", null), showValue && !indeterminate ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-progress__value"
  }, valueText || `${Math.round(pct)}%`) : null) : null, /*#__PURE__*/React.createElement("div", {
    className: "b2e-progress__track",
    role: "progressbar",
    "aria-valuenow": indeterminate ? undefined : Math.round(pct),
    "aria-valuemin": 0,
    "aria-valuemax": 100
  }, /*#__PURE__*/React.createElement("div", {
    className: "b2e-progress__fill",
    style: {
      width: indeterminate ? undefined : `${pct}%`
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-check { display: inline-flex; align-items: flex-start; gap: var(--space-2); font-family: var(--font-sans); cursor: pointer; user-select: none; }
.b2e-check--disabled { opacity: 0.5; cursor: not-allowed; }
.b2e-check input { position: absolute; opacity: 0; width: 0; height: 0; }
.b2e-check__box {
  flex: none; width: 18px; height: 18px; margin-top: 1px; border-radius: var(--radius-xs);
  border: 1.5px solid var(--border-strong); background: var(--surface-card);
  display: inline-flex; align-items: center; justify-content: center; color: #fff;
  transition: background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.b2e-check__box svg { width: 13px; height: 13px; stroke-width: 3; opacity: 0; transform: scale(0.6); transition: opacity var(--dur-fast), transform var(--dur-fast) var(--ease-out); }
.b2e-check input:checked + .b2e-check__box,
.b2e-check input:indeterminate + .b2e-check__box { background: var(--accent); border-color: var(--accent); }
.b2e-check input:checked + .b2e-check__box svg,
.b2e-check input:indeterminate + .b2e-check__box svg { opacity: 1; transform: scale(1); }
.b2e-check input:focus-visible + .b2e-check__box { box-shadow: var(--focus-ring); }
.b2e-check__text { display: flex; flex-direction: column; gap: 1px; }
.b2e-check__label { font-size: var(--text-md); color: var(--text-strong); line-height: 1.3; }
.b2e-check__desc { font-size: var(--text-sm); color: var(--text-muted); }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-check-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-check-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const Check = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M20 6 9 17l-5-5"
}));
const Dash = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14"
}));

/** Checkbox with label + optional description. Supports indeterminate. */
function Checkbox({
  label,
  description,
  checked,
  indeterminate = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /*#__PURE__*/React.createElement("label", {
    className: ['b2e-check', disabled ? 'b2e-check--disabled' : '', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    ref: ref,
    type: "checkbox",
    checked: checked,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "b2e-check__box"
  }, indeterminate ? /*#__PURE__*/React.createElement(Dash, null) : /*#__PURE__*/React.createElement(Check, null)), label || description ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-check__text"
  }, label ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-check__label"
  }, label) : null, description ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-check__desc"
  }, description) : null) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-field { display: flex; flex-direction: column; gap: 6px; font-family: var(--font-sans); }
.b2e-field__label { font-size: var(--text-sm); font-weight: 600; color: var(--text-strong); }
.b2e-field__label .req { color: var(--danger); margin-left: 2px; }
.b2e-field__hint { font-size: var(--text-xs); color: var(--text-muted); }
.b2e-field__hint--error { color: var(--danger); }
.b2e-input {
  display: flex; align-items: center; gap: var(--space-2);
  background: var(--surface-card); border: 1px solid var(--border-default);
  border-radius: var(--radius-md); padding: 0 var(--space-3); height: 40px;
  transition: border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
  color: var(--text-muted);
}
.b2e-input:focus-within { border-color: var(--accent); box-shadow: var(--focus-ring); }
.b2e-input--error { border-color: var(--danger); }
.b2e-input--error:focus-within { box-shadow: 0 0 0 3px color-mix(in oklab, var(--danger) 35%, transparent); }
.b2e-input--sm { height: 32px; font-size: var(--text-sm); }
.b2e-input--lg { height: 48px; }
.b2e-input--disabled { opacity: 0.55; pointer-events: none; background: var(--bg-subtle); }
.b2e-input input {
  flex: 1; border: 0; outline: 0; background: transparent; min-width: 0;
  font-family: var(--font-sans); font-size: var(--text-md); color: var(--text-strong);
}
.b2e-input--mono input { font-family: var(--font-mono); font-size: var(--text-sm); }
.b2e-input input::placeholder { color: var(--text-subtle); }
.b2e-input svg { width: 17px; height: 17px; flex: none; }
.b2e-input__affix { font-size: var(--text-sm); color: var(--text-muted); white-space: nowrap; }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-input-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-input-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Labeled text input with optional icon/affix, hint, and error states. */
function Input({
  label,
  hint,
  error,
  required = false,
  size = 'md',
  iconLeft,
  affix,
  mono = false,
  disabled = false,
  id,
  className = '',
  ...rest
}) {
  const fieldId = id || (label ? `b2e-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const boxCls = ['b2e-input', size !== 'md' ? `b2e-input--${size}` : '', error ? 'b2e-input--error' : '', disabled ? 'b2e-input--disabled' : '', mono ? 'b2e-input--mono' : ''].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    className: ['b2e-field', className].filter(Boolean).join(' ')
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "b2e-field__label",
    htmlFor: fieldId
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*") : null) : null, /*#__PURE__*/React.createElement("div", {
    className: boxCls
  }, iconLeft || null, /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    disabled: disabled,
    "aria-invalid": !!error
  }, rest)), affix ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-input__affix"
  }, affix) : null), error ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-field__hint b2e-field__hint--error"
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-field__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-select { position: relative; display: flex; flex-direction: column; gap: 6px; font-family: var(--font-sans); }
.b2e-select__label { font-size: var(--text-sm); font-weight: 600; color: var(--text-strong); }
.b2e-select__wrap { position: relative; display: flex; align-items: center; }
.b2e-select select {
  appearance: none; -webkit-appearance: none; width: 100%;
  background: var(--surface-card); border: 1px solid var(--border-default);
  border-radius: var(--radius-md); height: 40px; padding: 0 36px 0 var(--space-3);
  font-family: var(--font-sans); font-size: var(--text-md); color: var(--text-strong);
  cursor: pointer; transition: border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.b2e-select select:focus-visible { outline: none; border-color: var(--accent); box-shadow: var(--focus-ring); }
.b2e-select--sm select { height: 32px; font-size: var(--text-sm); }
.b2e-select__chev { position: absolute; right: 11px; pointer-events: none; color: var(--text-muted); display: flex; }
.b2e-select__chev svg { width: 16px; height: 16px; }
.b2e-select select:disabled { opacity: 0.55; background: var(--bg-subtle); cursor: not-allowed; }
.b2e-select__hint { font-size: var(--text-xs); color: var(--text-muted); }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-select-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-select-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const Chevron = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.75",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "m6 9 6 6 6-6"
}));

/** Native select, styled to match inputs. Pass `options` or <option> children. */
function Select({
  label,
  hint,
  size = 'md',
  options,
  id,
  className = '',
  children,
  ...rest
}) {
  const fieldId = id || (label ? `b2e-sel-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    className: ['b2e-select', size === 'sm' ? 'b2e-select--sm' : '', className].filter(Boolean).join(' ')
  }, label ? /*#__PURE__*/React.createElement("label", {
    className: "b2e-select__label",
    htmlFor: fieldId
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    className: "b2e-select__wrap"
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fieldId
  }, rest), options ? options.map(o => {
    const value = typeof o === 'string' ? o : o.value;
    const text = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, text);
  }) : children), /*#__PURE__*/React.createElement("span", {
    className: "b2e-select__chev"
  }, /*#__PURE__*/React.createElement(Chevron, null))), hint ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-select__hint"
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-switch { display: inline-flex; align-items: center; gap: var(--space-3); font-family: var(--font-sans); cursor: pointer; user-select: none; }
.b2e-switch--disabled { opacity: 0.5; cursor: not-allowed; }
.b2e-switch input { position: absolute; opacity: 0; width: 0; height: 0; }
.b2e-switch__track {
  flex: none; width: 38px; height: 22px; border-radius: var(--radius-pill);
  background: var(--border-strong); position: relative;
  transition: background var(--dur-base) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out);
}
.b2e-switch__thumb {
  position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%;
  background: #fff; box-shadow: var(--shadow-xs);
  transition: transform var(--dur-base) var(--ease-out);
}
.b2e-switch input:checked + .b2e-switch__track { background: var(--accent); }
.b2e-switch input:checked + .b2e-switch__track .b2e-switch__thumb { transform: translateX(16px); }
.b2e-switch input:focus-visible + .b2e-switch__track { box-shadow: var(--focus-ring); }
.b2e-switch__label { font-size: var(--text-md); color: var(--text-strong); }
.b2e-switch--sm .b2e-switch__track { width: 32px; height: 18px; }
.b2e-switch--sm .b2e-switch__thumb { width: 14px; height: 14px; }
.b2e-switch--sm input:checked + .b2e-switch__track .b2e-switch__thumb { transform: translateX(14px); }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-switch-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-switch-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** On/off toggle for per-template / per-option settings. */
function Switch({
  label,
  checked,
  size = 'md',
  disabled = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['b2e-switch', size === 'sm' ? 'b2e-switch--sm' : '', disabled ? 'b2e-switch--disabled' : '', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "b2e-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-switch__thumb"
  })), label ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-switch__label"
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/migration/MappingRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-maprow {
  display: grid; grid-template-columns: auto 1fr auto 1fr auto; align-items: center; gap: var(--space-3);
  padding: var(--space-3) var(--space-4); background: var(--surface-card);
  border: 1px solid var(--border-default); border-radius: var(--radius-md);
  font-family: var(--font-sans);
}
.b2e-maprow + .b2e-maprow { margin-top: -1px; border-radius: 0; }
.b2e-maprow:first-child { border-radius: var(--radius-md) var(--radius-md) 0 0; }
.b2e-maprow:last-child { border-radius: 0 0 var(--radius-md) var(--radius-md); }
.b2e-maprow:only-child { border-radius: var(--radius-md); }
.b2e-maprow--excluded { opacity: 0.5; }
.b2e-maprow__item { display: flex; align-items: center; gap: var(--space-2); min-width: 0; }
.b2e-maprow__icn { flex: none; color: var(--text-muted); display: inline-flex; }
.b2e-maprow__icn svg { width: 17px; height: 17px; }
.b2e-maprow__name { font-size: var(--text-md); color: var(--text-strong); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.b2e-maprow__type { font-family: var(--font-mono); font-size: var(--text-2xs); color: var(--text-muted); background: var(--bg-muted); padding: 2px 6px; border-radius: var(--radius-xs); flex: none; }
.b2e-maprow__arrow { color: var(--text-subtle); display: inline-flex; }
.b2e-maprow__arrow svg { width: 16px; height: 16px; }
.b2e-maprow__status {
  display: inline-flex; align-items: center; gap: 5px; font-size: var(--text-xs); font-weight: 600;
  padding: 4px 9px; border-radius: var(--radius-pill); white-space: nowrap;
}
.b2e-maprow__dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.b2e-maprow__status--ready   { background: var(--bg-muted); color: var(--text-muted); }
.b2e-maprow__status--mapped  { background: var(--accent-subtle); color: var(--accent-ink); }
.b2e-maprow__status--review  { background: var(--warning-subtle); color: var(--warning); }
.b2e-maprow__status--excluded{ background: var(--bg-muted); color: var(--text-subtle); }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-maprow-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-maprow-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const Arrow = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.9",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14"
}), /*#__PURE__*/React.createElement("path", {
  d: "m13 6 6 6-6 6"
}));
const STATUS_LABEL = {
  ready: 'Ready',
  mapped: 'Mapped',
  review: 'Needs review',
  excluded: 'Excluded'
};

/** A single source→target mapping line for the wizard's content/template tables. */
function MappingRow({
  icon,
  source,
  sourceType,
  target,
  status = 'ready',
  control,
  className = '',
  ...rest
}) {
  const excluded = status === 'excluded';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['b2e-maprow', excluded ? 'b2e-maprow--excluded' : '', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", null, control || null), /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__item"
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__icn"
  }, icon) : null, /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__name"
  }, source), sourceType ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__type"
  }, sourceType) : null), /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__arrow"
  }, /*#__PURE__*/React.createElement(Arrow, null)), /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__name"
  }, target)), /*#__PURE__*/React.createElement("span", {
    className: `b2e-maprow__status b2e-maprow__status--${status}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-maprow__dot"
  }), STATUS_LABEL[status]));
}
Object.assign(__ds_scope, { MappingRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/migration/MappingRow.jsx", error: String((e && e.message) || e) }); }

// components/migration/PairBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-pair { display: inline-flex; align-items: stretch; gap: 0; font-family: var(--font-sans); }
.b2e-pair__node {
  display: flex; align-items: center; gap: var(--space-3);
  background: var(--surface-card); border: 1px solid var(--border-default);
  border-radius: var(--radius-lg); padding: var(--space-2) var(--space-4); min-width: 0;
}
.b2e-pair__badge {
  flex: none; width: 34px; height: 34px; border-radius: var(--radius-md);
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-weight: 700; font-size: 17px;
}
.b2e-pair__badge--source { background: var(--source-subtle); color: var(--source-ink); border: 1.5px solid var(--source-border); }
.b2e-pair__badge--target { background: var(--accent-subtle); color: var(--accent-ink); border: 1.5px solid var(--accent-border); }
.b2e-pair__meta { display: flex; flex-direction: column; gap: 0; min-width: 0; }
.b2e-pair__role { font-size: var(--text-2xs); text-transform: uppercase; letter-spacing: var(--tracking-caps); font-weight: 600; }
.b2e-pair__role--source { color: var(--source-ink); }
.b2e-pair__role--target { color: var(--accent-ink); }
.b2e-pair__url { font-family: var(--font-mono); font-size: var(--text-sm); color: var(--text-strong); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 200px; }
.b2e-pair__arc {
  display: flex; align-items: center; padding: 0 var(--space-3); position: relative;
}
.b2e-pair__arc svg { width: 22px; height: 22px; color: var(--accent-ink); }
.b2e-pair__status { display: inline-flex; align-items: center; gap: 5px; margin-left: var(--space-3); font-size: var(--text-sm); font-weight: 600; }
.b2e-pair__status--ok { color: var(--success); }
.b2e-pair__status--off { color: var(--text-muted); }
.b2e-pair__dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-pair-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-pair-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const ArcIcon = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.9",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M8 3 4 7l4 4"
}), /*#__PURE__*/React.createElement("path", {
  d: "M4 7h16"
}), /*#__PURE__*/React.createElement("path", {
  d: "m16 21 4-4-4-4"
}), /*#__PURE__*/React.createElement("path", {
  d: "M20 17H4"
}));

/** Bricks-source → Etch-target site pairing lockup. The migration arc, with URLs + status. */
function PairBadge({
  sourceUrl = 'bricks.example.com',
  targetUrl = 'etch.example.com',
  status = 'paired',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['b2e-pair', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "b2e-pair__node"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__badge b2e-pair__badge--source"
  }, "B"), /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__role b2e-pair__role--source"
  }, "Bricks source"), /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__url"
  }, sourceUrl))), /*#__PURE__*/React.createElement("div", {
    className: "b2e-pair__arc"
  }, /*#__PURE__*/React.createElement(ArcIcon, null)), /*#__PURE__*/React.createElement("div", {
    className: "b2e-pair__node"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__badge b2e-pair__badge--target"
  }, "E"), /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__role b2e-pair__role--target"
  }, "Etch target"), /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__url"
  }, targetUrl))), status === 'paired' ? /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__status b2e-pair__status--ok"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__dot"
  }), "Paired") : /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__status b2e-pair__status--off"
  }, /*#__PURE__*/React.createElement("span", {
    className: "b2e-pair__dot"
  }), "Not paired"));
}
Object.assign(__ds_scope, { PairBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/migration/PairBadge.jsx", error: String((e && e.message) || e) }); }

// components/migration/StepRail.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.b2e-steprail { display: flex; flex-direction: column; gap: 2px; font-family: var(--font-sans); }
.b2e-steprail__item { display: flex; align-items: flex-start; gap: var(--space-3); padding: var(--space-2) 0; position: relative; }
.b2e-steprail__marker {
  flex: none; width: 26px; height: 26px; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--font-mono); font-size: var(--text-xs); font-weight: 600;
  border: 1.5px solid var(--border-strong); background: var(--surface-card); color: var(--text-muted);
  z-index: 1; transition: all var(--dur-base) var(--ease-out);
}
.b2e-steprail__marker svg { width: 14px; height: 14px; }
.b2e-steprail__line { position: absolute; left: 13px; top: 30px; bottom: -8px; width: 1.5px; background: var(--border-default); }
.b2e-steprail__item:last-child .b2e-steprail__line { display: none; }
.b2e-steprail__text { display: flex; flex-direction: column; gap: 1px; padding-top: 3px; }
.b2e-steprail__label { font-size: var(--text-md); font-weight: 600; color: var(--text-body); }
.b2e-steprail__desc { font-size: var(--text-sm); color: var(--text-muted); }
/* done */
.b2e-steprail__item--done .b2e-steprail__marker { background: var(--accent); border-color: var(--accent); color: var(--accent-fg); }
.b2e-steprail__item--done .b2e-steprail__line { background: var(--accent); }
.b2e-steprail__item--done .b2e-steprail__label { color: var(--text-strong); }
/* active */
.b2e-steprail__item--active .b2e-steprail__marker { border-color: var(--accent); color: var(--accent); box-shadow: 0 0 0 4px var(--accent-subtle); }
.b2e-steprail__item--active .b2e-steprail__label { color: var(--text-strong); }
/* error */
.b2e-steprail__item--error .b2e-steprail__marker { border-color: var(--danger); color: var(--danger); }

/* horizontal */
.b2e-steprail--horizontal { flex-direction: row; gap: 0; }
.b2e-steprail--horizontal .b2e-steprail__item { flex-direction: column; align-items: center; text-align: center; flex: 1; padding: 0; }
.b2e-steprail--horizontal .b2e-steprail__line { left: calc(50% + 16px); right: auto; top: 12px; bottom: auto; width: auto; height: 1.5px; width: calc(100% - 32px); }
.b2e-steprail--horizontal .b2e-steprail__text { padding-top: 8px; align-items: center; }
`;
if (typeof document !== 'undefined' && !document.getElementById('b2e-steprail-style')) {
  const s = document.createElement('style');
  s.id = 'b2e-steprail-style';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const CheckIcon = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "3",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M20 6 9 17l-5-5"
}));

/** Wizard step indicator. Pass `steps` and the active index; statuses derive automatically. */
function StepRail({
  steps = [],
  current = 0,
  orientation = 'vertical',
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['b2e-steprail', orientation === 'horizontal' ? 'b2e-steprail--horizontal' : '', className].filter(Boolean).join(' ')
  }, rest), steps.map((step, i) => {
    const label = typeof step === 'string' ? step : step.label;
    const desc = typeof step === 'string' ? null : step.desc;
    const explicit = typeof step === 'string' ? null : step.status;
    const status = explicit || (i < current ? 'done' : i === current ? 'active' : 'upcoming');
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: `b2e-steprail__item b2e-steprail__item--${status}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "b2e-steprail__marker"
    }, status === 'done' ? /*#__PURE__*/React.createElement(CheckIcon, null) : i + 1), /*#__PURE__*/React.createElement("span", {
      className: "b2e-steprail__line"
    }), /*#__PURE__*/React.createElement("span", {
      className: "b2e-steprail__text"
    }, /*#__PURE__*/React.createElement("span", {
      className: "b2e-steprail__label"
    }, label), desc ? /*#__PURE__*/React.createElement("span", {
      className: "b2e-steprail__desc"
    }, desc) : null));
  }));
}
Object.assign(__ds_scope, { StepRail });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/migration/StepRail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Benefits.jsx
try { (() => {
/* global React */
const {
  Callout
} = window.Bricks2EtchDesignSystem_22a2a0;
function Benefits() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-section mkt-section--alt",
    id: "benefits"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-container mkt-benefits"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-benefits__main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-eyebrow"
  }, "Benefits"), /*#__PURE__*/React.createElement("h2", {
    className: "mkt-section__title"
  }, "Why Bricks2Etch exists"), /*#__PURE__*/React.createElement("p", {
    className: "mkt-benefits__lead"
  }, "Bricks2Etch is the first and only WordPress plugin built to migrate Bricks Builder sites to Etch. Etch does not offer a native Bricks import \u2014 ", /*#__PURE__*/React.createElement("strong", null, "without Bricks2Etch, the only path is a manual rebuild"), " on the Etch site."), /*#__PURE__*/React.createElement("ul", {
    className: "mkt-checklist"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check"
  }), "Purpose-built for this builder pair \u2014 one plugin, one workflow."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check"
  }), "From global classes and templates to posts, media, fonts, and dynamic data."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check"
  }), "Template phase before posts, CSS hygiene, and safeguards for PHP limits."))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-benefits__aside"
  }, /*#__PURE__*/React.createElement(Callout, {
    tone: "warning",
    title: "Honest expectations"
  }, "Bricks2Etch saves you from rebuilding everything by hand \u2014 but it is not a guarantee of a perfect site on the first pass. Unusual setups, heavy custom code, or third-party add-ons may need manual review. Always plan time for QA on the Etch site before you call the project done."))));
}
window.Benefits = Benefits;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Benefits.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Faq.jsx
try { (() => {
/* global React */
const FAQS = [{
  q: 'What do I need technically to run a migration?',
  a: 'Two separate WordPress installs: a Bricks source site and an Etch target site, each meeting the WordPress and PHP requirements. Install Bricks2Etch on both. Pairing uses the target URL and migration key from the Etch target site.'
}, {
  q: 'Can I install Etch on top of my existing live Bricks site?',
  a: 'No — for a planned switch you typically set up Etch on a separate staging or target site, migrate there, then go live after quality checks. Your Bricks source stays untouched until you are ready, and risk stays lower.'
}, {
  q: 'Do I need an Etch license?',
  a: 'Yes. Etch runs on the target site. Without Etch on the target there is no meaningful migration to Etch. Licenses and details at etchwp.com.'
}, {
  q: 'Will everything migrate perfectly 1:1?',
  a: 'No — no migration can guarantee 100% perfection. Bricks2Etch reliably moves a large share of structure, styles, content, media, and field data. Real sites can still need edge-case follow-up and QA — that is normal.'
}, {
  q: 'What about sliders, tabs, accordions, Frames, or add-ons?',
  a: 'Interactive specialty elements often do not land as fully finished Etch-native widgets. Plan a little follow-up — many building blocks are quick to add from patterns.etchwp.com, then tune styling to match your brand.'
}, {
  q: 'What about Automatic.css (ACSS)?',
  a: 'ACSS v3 and v4 both migrate cleanly into Etch. Bricks2Etch normalises legacy ACSS 3 values and maps them to what ACSS 4 expects, so your CSS lines up with the current scale and tokens.'
}];
function FaqItem({
  item,
  open,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `mkt-faq__item${open ? ' is-open' : ''}`
  }, /*#__PURE__*/React.createElement("button", {
    className: "mkt-faq__q",
    onClick: onToggle,
    "aria-expanded": open
  }, /*#__PURE__*/React.createElement("span", null, item.q), /*#__PURE__*/React.createElement("i", {
    "data-lucide": open ? 'minus' : 'plus'
  })), /*#__PURE__*/React.createElement("div", {
    className: "mkt-faq__a",
    style: {
      maxHeight: open ? '260px' : '0'
    }
  }, /*#__PURE__*/React.createElement("p", null, item.a)));
}
function Faq() {
  const [open, setOpen] = React.useState(0);
  React.useEffect(() => {
    window.lucide && lucide.createIcons({
      attrs: {
        'stroke-width': 1.75
      }
    });
  }, [open]);
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-section mkt-section--alt",
    id: "faq"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-container mkt-faq"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head mkt-section__head--left"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-eyebrow"
  }, "FAQ"), /*#__PURE__*/React.createElement("h2", {
    className: "mkt-section__title"
  }, "Got questions? We\u2019ve got answers.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-faq__list"
  }, FAQS.map((item, i) => /*#__PURE__*/React.createElement(FaqItem, {
    key: i,
    item: item,
    open: open === i,
    onToggle: () => setOpen(open === i ? -1 : i)
  })))));
}
window.Faq = Faq;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Faq.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Features.jsx
try { (() => {
/* global React */
const {
  Card,
  Badge
} = window.Bricks2EtchDesignSystem_22a2a0;
const FEATURES = [{
  icon: 'wand-sparkles',
  title: 'Guided migration wizard',
  desc: 'Connect your Bricks source and Etch target, map posts and templates, set options, and run — without rebuilding from scratch.'
}, {
  icon: 'sliders-horizontal',
  title: 'Fine-grained control',
  desc: 'Per-post targets, per-template toggles, exclusions for meta and posts — so only what you intend crosses over.'
}, {
  icon: 'shield-check',
  title: 'Secure site pairing',
  desc: 'Time-limited, JWT-based pairing between two WordPress installs — designed for staging, production, and agency workflows.'
}, {
  icon: 'database',
  title: 'Dynamic data & fields',
  desc: 'ACF, Meta Box, and JetEngine-style flows and attachment-loop context are handled with sensible remaps and exclusions.'
}, {
  icon: 'images',
  title: 'Reliable media',
  desc: 'Batched uploads with automatic rest_route retry when /wp-json/ returns 404, plus slug-based dedupe.'
}, {
  icon: 'rotate-cw',
  title: 'Idempotent & re-runnable',
  desc: 'Safer retries on large sites. Progress and logging show exactly what ran and what is left.'
}];
function Features() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-section",
    id: "features"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-eyebrow"
  }, "Features"), /*#__PURE__*/React.createElement("h2", {
    className: "mkt-section__title"
  }, "Everything you need to move Bricks sites to Etch"), /*#__PURE__*/React.createElement("p", {
    className: "mkt-section__lead"
  }, "Bricks2Etch carries structure and work from Bricks into Etch \u2014 global styles, templates, posts, media, field data, and components \u2014 in one coordinated workflow.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-feature-grid"
  }, FEATURES.map(f => /*#__PURE__*/React.createElement(Card, {
    key: f.title,
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": f.icon
    }),
    title: f.title,
    desc: f.desc
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-acss"
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "etch",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check"
    })
  }, "ACSS v3 & v4"), /*#__PURE__*/React.createElement("p", null, "Automatic.css migrates cleanly \u2014 legacy ACSS 3 values are normalised and mapped to the ACSS 4 scale and tokens."))));
}
window.Features = Features;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Features.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Footer.jsx
try { (() => {
/* global React */
const {
  Button
} = window.Bricks2EtchDesignSystem_22a2a0;
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "mkt-footer",
    id: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-container mkt-footer__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__brand"
  }, /*#__PURE__*/React.createElement("a", {
    className: "mkt-brand",
    href: "#top"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/etch-icon.svg",
    alt: "",
    width: "28",
    height: "28",
    style: {
      borderRadius: '6px'
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "mkt-wordmark"
  }, "Bricks", /*#__PURE__*/React.createElement("em", null, "2"), "Etch")), /*#__PURE__*/React.createElement("p", {
    className: "mkt-footer__tag"
  }, "The first and only Bricks \u2192 Etch migration plugin for WordPress."), /*#__PURE__*/React.createElement(Button, {
    as: "a",
    href: "#pricing",
    size: "sm",
    iconRight: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-right"
    })
  }, "Get Bricks2Etch \u2014 \u20AC99")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-footer__cols"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "Product"), /*#__PURE__*/React.createElement("a", {
    href: "#features"
  }, "Features"), /*#__PURE__*/React.createElement("a", {
    href: "#pricing"
  }, "Pricing"), /*#__PURE__*/React.createElement("a", {
    href: "#faq"
  }, "FAQ"), /*#__PURE__*/React.createElement("a", {
    href: "#account"
  }, "Account")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "Legal"), /*#__PURE__*/React.createElement("a", {
    href: "#refund"
  }, "Cancellation & Refund"), /*#__PURE__*/React.createElement("a", {
    href: "#imprint"
  }, "Legal Notice / Imprint"), /*#__PURE__*/React.createElement("a", {
    href: "#privacy"
  }, "Privacy Policy"), /*#__PURE__*/React.createElement("a", {
    href: "#terms"
  }, "Terms & Conditions")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", null, "Ecosystem"), /*#__PURE__*/React.createElement("a", {
    href: "https://etchwp.com"
  }, "Etch"), /*#__PURE__*/React.createElement("a", {
    href: "https://patterns.etchwp.com"
  }, "Etch Patterns"), /*#__PURE__*/React.createElement("a", {
    href: "https://docs.automaticcss.com"
  }, "Automatic.css")))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-container mkt-footer__base"
  }, /*#__PURE__*/React.createElement("span", null, "Copyright \xA9 2026 Bricks2Etch"), /*#__PURE__*/React.createElement("span", {
    className: "mkt-footer__made"
  }, "Built for serious WordPress migrations")));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Hero.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  PairBadge,
  ProgressBar
} = window.Bricks2EtchDesignSystem_22a2a0;
function HeroMock() {
  return /*#__PURE__*/React.createElement("div", {
    className: "mkt-mock"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-mock__bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mkt-dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mkt-dot"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mkt-mock__url"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "lock"
  }), "acme-etch.dev/wp-admin/admin.php?page=bricks2etch")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-mock__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-mock__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-mock__title"
  }, "Migration \xB7 Run"), /*#__PURE__*/React.createElement(Badge, {
    tone: "info",
    dot: true
  }, "Running")), /*#__PURE__*/React.createElement(PairBadge, {
    sourceUrl: "acme-bricks.dev",
    targetUrl: "acme-etch.dev",
    status: "paired"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mkt-mock__prog"
  }, /*#__PURE__*/React.createElement(ProgressBar, {
    label: "Overall migration",
    value: 62,
    tone: "arc",
    size: "lg",
    valueText: "phase 3 / 4"
  })), /*#__PURE__*/React.createElement("div", {
    className: "mkt-log",
    "data-theme": "dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-log__line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, "12:04:33"), /*#__PURE__*/React.createElement("span", {
    className: "ok"
  }, "\u2713"), "templates \xB7 42 mapped"), /*#__PURE__*/React.createElement("div", {
    className: "mkt-log__line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, "12:04:47"), /*#__PURE__*/React.createElement("span", {
    className: "ok"
  }, "\u2713"), "posts \xB7 318 / 318"), /*#__PURE__*/React.createElement("div", {
    className: "mkt-log__line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, "12:05:09"), /*#__PURE__*/React.createElement("span", {
    className: "warn"
  }, "!"), "media retry \xB7 rest_route (/wp-json 404)"), /*#__PURE__*/React.createElement("div", {
    className: "mkt-log__line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, "12:05:12"), /*#__PURE__*/React.createElement("span", {
    className: "src"
  }, "\u2192"), "media \xB7 1,204 files"))));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-hero",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-container mkt-hero__grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__copy"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-eyebrow"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "arrow-right-left"
  }), "The only Bricks \u2192 Etch migration"), /*#__PURE__*/React.createElement("h1", {
    className: "mkt-hero__title"
  }, "From Bricks to Etch \u2014 ", /*#__PURE__*/React.createElement("span", {
    className: "mkt-grad"
  }, "without rebuilding from scratch.")), /*#__PURE__*/React.createElement("p", {
    className: "mkt-hero__sub"
  }, "Migrate global styles, templates, posts, media, custom fonts, and dynamic data through a guided WordPress wizard \u2014 with cleaner exported CSS/HTML, dependable media handling, and an admin UI built for long runs."), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__cta"
  }, /*#__PURE__*/React.createElement(Button, {
    as: "a",
    href: "#pricing",
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-right"
    })
  }, "Get Bricks2Etch"), /*#__PURE__*/React.createElement(Button, {
    as: "a",
    href: "#features",
    size: "lg",
    variant: "secondary"
  }, "Learn more")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__meta"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "badge-check"
  }), "\u20AC99 \xB7 pay once, unlimited sites"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "shield-check"
  }), "JWT-secured site pairing"))), /*#__PURE__*/React.createElement("div", {
    className: "mkt-hero__visual"
  }, /*#__PURE__*/React.createElement(HeroMock, null))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Nav.jsx
try { (() => {
/* global React */
const {
  Button
} = window.Bricks2EtchDesignSystem_22a2a0;
function Nav() {
  return /*#__PURE__*/React.createElement("header", {
    className: "mkt-nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-container mkt-nav__inner"
  }, /*#__PURE__*/React.createElement("a", {
    className: "mkt-brand",
    href: "#top"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/etch-icon.svg",
    alt: "",
    width: "30",
    height: "30",
    style: {
      borderRadius: '7px'
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "mkt-wordmark"
  }, "Bricks", /*#__PURE__*/React.createElement("em", null, "2"), "Etch")), /*#__PURE__*/React.createElement("nav", {
    className: "mkt-nav__links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#features"
  }, "Features"), /*#__PURE__*/React.createElement("a", {
    href: "#benefits"
  }, "Why"), /*#__PURE__*/React.createElement("a", {
    href: "#pricing"
  }, "Pricing"), /*#__PURE__*/React.createElement("a", {
    href: "#faq"
  }, "FAQ")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-nav__actions"
  }, /*#__PURE__*/React.createElement("a", {
    className: "mkt-nav__account",
    href: "#account"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "user-round"
  }), "Account"), /*#__PURE__*/React.createElement(Button, {
    as: "a",
    href: "#pricing",
    size: "sm",
    iconRight: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-right"
    })
  }, "Buy now"))));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Pricing.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge
} = window.Bricks2EtchDesignSystem_22a2a0;
const INCLUDES = ['Full Bricks → Etch migration — content, templates, global styles, and structure', 'Media & attachments handled as part of the migration workflow', 'Full ACF & Meta Box migration — CPTs, custom fields, options pages', 'Progress & logging — see what ran and what is left', 'Idempotent / re-runnable workflows — safer retries on large sites', 'One payment, LTD — use on unlimited production websites'];
function Pricing() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mkt-section",
    id: "pricing"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-eyebrow"
  }, "Pricing"), /*#__PURE__*/React.createElement("h2", {
    className: "mkt-section__title"
  }, "Migrate Bricks to Etch \u2014 pay once, use unlimited"), /*#__PURE__*/React.createElement("p", {
    className: "mkt-section__lead"
  }, "No subscriptions, no feature tiers \u2014 just Bricks2Etch LTD, built for serious migrations.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-pricing"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-price-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-price-card__top"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "mkt-price-card__name"
  }, "Bricks2Etch ", /*#__PURE__*/React.createElement(Badge, {
    tone: "etch",
    solid: true
  }, "LTD")), /*#__PURE__*/React.createElement("p", {
    className: "mkt-price-card__desc"
  }, "Pay once and use Bricks2Etch on ", /*#__PURE__*/React.createElement("strong", null, "unlimited"), " production websites.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-price-card__price"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mkt-price-card__amount"
  }, "\u20AC99"), /*#__PURE__*/React.createElement("span", {
    className: "mkt-price-card__per"
  }, "/ LTD"))), /*#__PURE__*/React.createElement("ul", {
    className: "mkt-checklist mkt-checklist--tight"
  }, INCLUDES.map(t => /*#__PURE__*/React.createElement("li", {
    key: t
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check"
  }), t))), /*#__PURE__*/React.createElement(Button, {
    as: "a",
    href: "#checkout",
    size: "lg",
    full: true,
    iconRight: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-right"
    })
  }, "Buy Bricks2Etch"), /*#__PURE__*/React.createElement("p", {
    className: "mkt-price-card__fine"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "lock"
  }), "Secure checkout via SureCart \xB7 payments via Mollie")), /*#__PURE__*/React.createElement("aside", {
    className: "mkt-pricing__note"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mkt-pricing__note-row"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "info"
  }), /*#__PURE__*/React.createElement("span", null, "Requires an Etch license on the target site. Licenses at ", /*#__PURE__*/React.createElement("a", {
    href: "https://etchwp.com"
  }, "etchwp.com"), ".")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-pricing__note-row"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "server"
  }), /*#__PURE__*/React.createElement("span", null, "You need two WordPress installs: a Bricks source and an Etch target.")), /*#__PURE__*/React.createElement("div", {
    className: "mkt-pricing__note-row"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "git-branch"
  }), /*#__PURE__*/React.createElement("span", null, "Migrate to staging, QA, then go live \u2014 your Bricks source stays untouched."))))));
}
window.Pricing = Pricing;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Pricing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wizard/StepOptions.jsx
try { (() => {
/* global React */
const {
  Select,
  Switch,
  Input,
  Callout
} = window.Bricks2EtchDesignSystem_22a2a0;
function StepOptions({
  options,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "wiz-step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-step__intro"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wiz-step__title"
  }, "Migration options"), /*#__PURE__*/React.createElement("p", {
    className: "wiz-step__lead"
  }, "Set how conflicts, ordering, and edge cases are handled before the run.")), /*#__PURE__*/React.createElement("div", {
    className: "wiz-options"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-card"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "wiz-card__title"
  }, "Strategy"), /*#__PURE__*/React.createElement("div", {
    className: "wiz-options__grid"
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Conflict handling",
    options: ['Skip existing', 'Overwrite', 'Create copy']
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Run order",
    options: ['Templates first (recommended)', 'Posts first']
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Media batch size",
    options: ['25 per batch', '50 per batch', '100 per batch']
  }), /*#__PURE__*/React.createElement(Select, {
    label: "ACSS normalisation",
    options: ['Auto (v3 → v4)', 'Off']
  }))), /*#__PURE__*/React.createElement("div", {
    className: "wiz-card"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "wiz-card__title"
  }, "Toggles"), /*#__PURE__*/React.createElement("div", {
    className: "wiz-toggles"
  }, /*#__PURE__*/React.createElement(Switch, {
    label: "Include media attachments",
    checked: options.media,
    onChange: () => onToggle('media')
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Slug-based media dedupe",
    checked: options.dedupe,
    onChange: () => onToggle('dedupe')
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Re-runnable (idempotent) mode",
    checked: options.idempotent,
    onChange: () => onToggle('idempotent')
  }), /*#__PURE__*/React.createElement(Switch, {
    label: "Dry run \u2014 log only, no writes",
    checked: options.dryRun,
    onChange: () => onToggle('dryRun')
  }))), /*#__PURE__*/React.createElement("div", {
    className: "wiz-card"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "wiz-card__title"
  }, "Exclusions"), /*#__PURE__*/React.createElement(Input, {
    label: "Exclude meta keys",
    mono: true,
    placeholder: "_edit_lock, _wp_old_slug",
    defaultValue: "_edit_lock, _bricks_page_content_2",
    hint: "Comma-separated. Matching post meta will not be migrated."
  })), /*#__PURE__*/React.createElement(Callout, {
    tone: "warning",
    title: "Before you run"
  }, "Plan time for QA on the Etch site. Interactive elements (sliders, tabs, accordions, Frames) may need manual follow-up \u2014 that is expected, not a failure.")));
}
window.StepOptions = StepOptions;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wizard/StepOptions.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wizard/StepPair.jsx
try { (() => {
/* global React */
const {
  Input,
  Button,
  Callout,
  PairBadge,
  Badge
} = window.Bricks2EtchDesignSystem_22a2a0;
function StepPair({
  paired,
  onPair
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "wiz-step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-step__intro"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wiz-step__title"
  }, "Pair your Bricks source with the Etch target"), /*#__PURE__*/React.createElement("p", {
    className: "wiz-step__lead"
  }, "Pairing creates a time-limited, JWT-based connection between the two WordPress installs. Enter the target URL and migration key from the Etch target site.")), paired ? /*#__PURE__*/React.createElement("div", {
    className: "wiz-paired"
  }, /*#__PURE__*/React.createElement(PairBadge, {
    sourceUrl: "acme-bricks.dev",
    targetUrl: "acme-etch.dev",
    status: "paired"
  }), /*#__PURE__*/React.createElement(Callout, {
    tone: "success",
    title: "Pair established"
  }, "JWT valid for 600 seconds. You can now select content to migrate.")) : /*#__PURE__*/React.createElement("div", {
    className: "wiz-card wiz-pairform"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-pairform__grid"
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Etch target URL",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "link"
    }),
    mono: true,
    defaultValue: "https://acme-etch.dev"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Migration key",
    required: true,
    mono: true,
    placeholder: "b2e_xxxxxxxxxxxx",
    defaultValue: "b2e_3f9c0a14d2e8"
  })), /*#__PURE__*/React.createElement("div", {
    className: "wiz-pairform__foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wiz-pairform__hint"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "shield-check"
  }), "Keys are single-use and expire automatically."), /*#__PURE__*/React.createElement(Button, {
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "link"
    }),
    onClick: onPair
  }, "Pair sites"))), /*#__PURE__*/React.createElement("div", {
    className: "wiz-reqs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wiz-reqs__label"
  }, "Requirements"), /*#__PURE__*/React.createElement("div", {
    className: "wiz-reqs__items"
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check"
    })
  }, "Bricks source install"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check"
    })
  }, "Etch target install"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check"
    })
  }, "Plugin active on both"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    icon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check"
    })
  }, "PHP 8.1+"))));
}
window.StepPair = StepPair;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wizard/StepPair.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wizard/StepRun.jsx
try { (() => {
/* global React */
const {
  Button,
  ProgressBar,
  Badge,
  Callout
} = window.Bricks2EtchDesignSystem_22a2a0;
const PHASES = [{
  key: 'pair',
  label: 'Site pairing',
  detail: 'JWT · 600s'
}, {
  key: 'styles',
  label: 'Global styles',
  detail: '128 classes · ACSS v3 → v4'
}, {
  key: 'templates',
  label: 'Templates',
  detail: '42 templates'
}, {
  key: 'posts',
  label: 'Posts & pages',
  detail: '318 items'
}, {
  key: 'media',
  label: 'Media',
  detail: '1,204 files'
}, {
  key: 'data',
  label: 'Dynamic data',
  detail: '37 fields'
}];
const SCRIPT = [{
  t: '12:04:31',
  s: 'ok',
  m: 'pair established — jwt exp 600s',
  phase: 0
}, {
  t: '12:04:33',
  s: 'ok',
  m: 'global styles — 128 classes normalised (ACSS v3 → v4)',
  phase: 1
}, {
  t: '12:04:41',
  s: 'ok',
  m: 'templates — phase 1/4 · 42 mapped',
  phase: 2
}, {
  t: '12:04:47',
  s: 'run',
  m: 'posts — phase 2/4 · batching 318 items',
  phase: 3
}, {
  t: '12:04:58',
  s: 'ok',
  m: 'posts — 318 / 318 written',
  phase: 3
}, {
  t: '12:05:09',
  s: 'warn',
  m: 'media — /wp-json 404, retrying via rest_route',
  phase: 4
}, {
  t: '12:05:12',
  s: 'ok',
  m: 'media — 1,204 files · 11 deduped by slug',
  phase: 4
}, {
  t: '12:05:18',
  s: 'ok',
  m: 'dynamic data — 37 fields remapped (ACF, Meta Box)',
  phase: 5
}, {
  t: '12:05:19',
  s: 'done',
  m: 'migration complete — review queued items on Etch',
  phase: 6
}];
function StepRun({
  onState
}) {
  const [running, setRunning] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [lines, setLines] = React.useState([]);
  const [phase, setPhase] = React.useState(-1);
  const logRef = React.useRef(null);
  const pct = done ? 100 : phase < 0 ? 0 : Math.min(100, Math.round(phase / 6 * 100));
  const start = () => {
    setRunning(true);
    setLines([]);
    setPhase(0);
    onState && onState('running');
    let i = 0;
    const tick = () => {
      if (i >= SCRIPT.length) {
        setRunning(false);
        setDone(true);
        setPhase(6);
        onState && onState('done');
        return;
      }
      const entry = SCRIPT[i];
      setLines(prev => [...prev, entry]);
      setPhase(entry.phase);
      i += 1;
      setTimeout(tick, 520);
    };
    setTimeout(tick, 300);
  };
  React.useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    window.lucide && lucide.createIcons({
      attrs: {
        'stroke-width': 1.75
      }
    });
  }, [lines, running, done]);
  const phaseStatus = idx => {
    if (done) return 'done';
    if (!running) return 'idle';
    if (idx < phase) return 'done';
    if (idx === phase) return 'active';
    return 'idle';
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "wiz-step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-step__intro"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wiz-step__title"
  }, "Run the migration"), /*#__PURE__*/React.createElement("p", {
    className: "wiz-step__lead"
  }, "Templates run before posts. Progress and logging show exactly what ran and what is left \u2014 the workflow is re-runnable if you need to retry.")), /*#__PURE__*/React.createElement("div", {
    className: "wiz-run"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-run__main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-run__bar"
  }, /*#__PURE__*/React.createElement(ProgressBar, {
    label: done ? 'Migration complete' : running ? 'Migrating…' : 'Ready to run',
    value: pct,
    tone: "arc",
    size: "lg",
    valueText: `${pct}%`
  })), /*#__PURE__*/React.createElement("div", {
    className: "wiz-log",
    "data-theme": "dark",
    ref: logRef
  }, lines.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "wiz-log__empty"
  }, "Log output will appear here\u2026") : lines.map((l, i) => /*#__PURE__*/React.createElement("div", {
    className: "wiz-log__line",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "t"
  }, l.t), /*#__PURE__*/React.createElement("span", {
    className: `g g--${l.s}`
  }, l.s === 'ok' || l.s === 'done' ? '✓' : l.s === 'warn' ? '!' : '→'), /*#__PURE__*/React.createElement("span", {
    className: "m"
  }, l.m))))), /*#__PURE__*/React.createElement("aside", {
    className: "wiz-run__phases"
  }, PHASES.map((p, i) => {
    const st = phaseStatus(i);
    return /*#__PURE__*/React.createElement("div", {
      key: p.key,
      className: `wiz-phase wiz-phase--${st}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "wiz-phase__icn"
    }, st === 'done' ? /*#__PURE__*/React.createElement("i", {
      "data-lucide": "circle-check"
    }) : st === 'active' ? /*#__PURE__*/React.createElement("i", {
      "data-lucide": "loader-circle",
      className: "spin"
    }) : /*#__PURE__*/React.createElement("i", {
      "data-lucide": "circle"
    })), /*#__PURE__*/React.createElement("span", {
      className: "wiz-phase__meta"
    }, /*#__PURE__*/React.createElement("span", {
      className: "wiz-phase__label"
    }, p.label), /*#__PURE__*/React.createElement("span", {
      className: "wiz-phase__detail"
    }, p.detail)));
  }))), done ? /*#__PURE__*/React.createElement(Callout, {
    tone: "success",
    title: "Migration complete"
  }, "1 item is queued for review (Hero Slider). Open the Etch site, QA the queued items, then go live.") : /*#__PURE__*/React.createElement("div", {
    className: "wiz-run__cta"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": running ? 'loader-circle' : 'play',
      className: running ? 'spin' : ''
    }),
    onClick: start,
    disabled: running
  }, running ? 'Migrating…' : 'Start migration'), /*#__PURE__*/React.createElement("span", {
    className: "wiz-run__cta-note"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "rotate-cw"
  }), "Safe to re-run \u2014 idempotent on large sites.")));
}
window.StepRun = StepRun;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wizard/StepRun.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wizard/StepSelect.jsx
try { (() => {
/* global React */
const {
  Switch,
  Checkbox,
  MappingRow,
  Badge
} = window.Bricks2EtchDesignSystem_22a2a0;
const I = n => /*#__PURE__*/React.createElement("i", {
  "data-lucide": n
});
const GROUPS = [{
  key: 'styles',
  icon: 'palette',
  label: 'Global styles',
  count: '128 classes',
  defaultOn: true
}, {
  key: 'templates',
  icon: 'layout-template',
  label: 'Templates',
  count: '42',
  defaultOn: true
}, {
  key: 'posts',
  icon: 'file-text',
  label: 'Posts & pages',
  count: '318',
  defaultOn: true
}, {
  key: 'media',
  icon: 'image',
  label: 'Media library',
  count: '1,204 files',
  defaultOn: true
}, {
  key: 'fonts',
  icon: 'type',
  label: 'Custom fonts',
  count: '6',
  defaultOn: true
}, {
  key: 'data',
  icon: 'database',
  label: 'Dynamic data (ACF, Meta Box)',
  count: '37 fields',
  defaultOn: true
}];
const ROWS = [{
  icon: 'file-text',
  source: 'Home',
  type: 'page',
  target: 'Home',
  status: 'mapped'
}, {
  icon: 'layout-template',
  source: 'Single Post',
  type: 'template',
  target: 'Single Post',
  status: 'mapped'
}, {
  icon: 'palette',
  source: 'Header / Footer',
  type: 'template',
  target: 'Header / Footer',
  status: 'mapped'
}, {
  icon: 'image',
  source: 'Hero Slider',
  type: 'frames',
  target: '—',
  status: 'review'
}, {
  icon: 'file-text',
  source: 'Old Landing 2024',
  type: 'page',
  target: '—',
  status: 'excluded'
}];
function StepSelect({
  groups,
  onToggleGroup
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "wiz-step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-step__intro"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wiz-step__title"
  }, "Select what crosses over"), /*#__PURE__*/React.createElement("p", {
    className: "wiz-step__lead"
  }, "Toggle whole groups, then fine-tune individual items. Templates run before posts; only what you enable is migrated.")), /*#__PURE__*/React.createElement("div", {
    className: "wiz-groups"
  }, GROUPS.map(g => /*#__PURE__*/React.createElement("label", {
    key: g.key,
    className: `wiz-group${groups[g.key] ? ' is-on' : ''}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "wiz-group__icn"
  }, I(g.icon)), /*#__PURE__*/React.createElement("span", {
    className: "wiz-group__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wiz-group__label"
  }, g.label), /*#__PURE__*/React.createElement("span", {
    className: "wiz-group__count"
  }, g.count)), /*#__PURE__*/React.createElement(Switch, {
    checked: groups[g.key],
    onChange: () => onToggleGroup(g.key)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "wiz-table"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-table__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wiz-table__title"
  }, "Content mapping preview"), /*#__PURE__*/React.createElement("div", {
    className: "wiz-table__legend"
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "etch",
    size: "sm"
  }, "3 mapped"), /*#__PURE__*/React.createElement(Badge, {
    tone: "warning",
    size: "sm"
  }, "1 needs review"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    size: "sm"
  }, "1 excluded"))), /*#__PURE__*/React.createElement("div", {
    className: "wiz-table__rows"
  }, ROWS.map((r, i) => /*#__PURE__*/React.createElement(MappingRow, {
    key: i,
    control: /*#__PURE__*/React.createElement(Checkbox, {
      checked: r.status !== 'excluded',
      readOnly: true
    }),
    icon: I(r.icon),
    source: r.source,
    sourceType: r.type,
    target: r.target,
    status: r.status
  })))));
}
window.StepSelect = StepSelect;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wizard/StepSelect.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wizard/Wizard.jsx
try { (() => {
/* global React, StepPair, StepSelect, StepOptions, StepRun */
const {
  Button,
  StepRail,
  Badge
} = window.Bricks2EtchDesignSystem_22a2a0;
const STEPS = [{
  label: 'Pair sites',
  desc: 'Bricks → Etch'
}, {
  label: 'Select content'
}, {
  label: 'Map & options'
}, {
  label: 'Run migration'
}];
function Wizard() {
  const [step, setStep] = React.useState(0);
  const [paired, setPaired] = React.useState(false);
  const [groups, setGroups] = React.useState({
    styles: true,
    templates: true,
    posts: true,
    media: true,
    fonts: true,
    data: true
  });
  const [options, setOptions] = React.useState({
    media: true,
    dedupe: true,
    idempotent: true,
    dryRun: false
  });
  const [runState, setRunState] = React.useState('idle');
  React.useEffect(() => {
    window.lucide && lucide.createIcons({
      attrs: {
        'stroke-width': 1.75
      }
    });
  }, [step, paired, groups, options]);
  const canContinue = step === 0 ? paired : step < 3;
  const next = () => setStep(s => Math.min(3, s + 1));
  const back = () => setStep(s => Math.max(0, s - 1));
  return /*#__PURE__*/React.createElement("div", {
    className: "wiz"
  }, /*#__PURE__*/React.createElement("header", {
    className: "wiz-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-header__top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wiz-header__title"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/etch-icon.svg",
    alt: "",
    width: "26",
    height: "26",
    style: {
      borderRadius: '6px'
    }
  }), /*#__PURE__*/React.createElement("h1", null, "Bricks2Etch ", /*#__PURE__*/React.createElement("span", null, "Migration")), /*#__PURE__*/React.createElement(Badge, {
    tone: "etch",
    size: "sm"
  }, "v1.0")), /*#__PURE__*/React.createElement("a", {
    className: "wiz-header__docs",
    href: "#"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "book-open"
  }), "Docs")), /*#__PURE__*/React.createElement("div", {
    className: "wiz-header__rail"
  }, /*#__PURE__*/React.createElement(StepRail, {
    orientation: "horizontal",
    current: step,
    steps: STEPS
  }))), /*#__PURE__*/React.createElement("div", {
    className: "wiz-stage"
  }, step === 0 && /*#__PURE__*/React.createElement(StepPair, {
    paired: paired,
    onPair: () => setPaired(true)
  }), step === 1 && /*#__PURE__*/React.createElement(StepSelect, {
    groups: groups,
    onToggleGroup: k => setGroups(g => ({
      ...g,
      [k]: !g[k]
    }))
  }), step === 2 && /*#__PURE__*/React.createElement(StepOptions, {
    options: options,
    onToggle: k => setOptions(o => ({
      ...o,
      [k]: !o[k]
    }))
  }), step === 3 && /*#__PURE__*/React.createElement(StepRun, {
    onState: setRunState
  })), /*#__PURE__*/React.createElement("footer", {
    className: "wiz-foot"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-left"
    }),
    onClick: back,
    disabled: step === 0
  }, "Back"), /*#__PURE__*/React.createElement("div", {
    className: "wiz-foot__right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wiz-foot__step"
  }, "Step ", step + 1, " of 4"), step < 3 ? /*#__PURE__*/React.createElement(Button, {
    iconRight: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-right"
    }),
    onClick: next,
    disabled: !canContinue
  }, "Continue") : /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "check"
    }),
    disabled: runState !== 'done'
  }, "Finish"))));
}
window.Wizard = Wizard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wizard/Wizard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/wizard/WpChrome.jsx
try { (() => {
/* global React */
// Simplified WordPress admin chrome (the GPL platform shell) hosting the plugin page.
const WP_MENU = [{
  icon: 'gauge',
  label: 'Dashboard'
}, {
  icon: 'pen-line',
  label: 'Posts'
}, {
  icon: 'image',
  label: 'Media'
}, {
  icon: 'file-text',
  label: 'Pages'
}, {
  icon: 'paintbrush',
  label: 'Appearance'
}, {
  icon: 'plug',
  label: 'Plugins'
}, {
  icon: 'users',
  label: 'Users'
}, {
  icon: 'settings',
  label: 'Settings'
}];
function WpChrome({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "wp",
    "data-theme": "dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wp-adminbar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wp-adminbar__logo"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "wordpress"
  })), /*#__PURE__*/React.createElement("span", {
    className: "wp-adminbar__site"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "home"
  }), "acme-etch.dev"), /*#__PURE__*/React.createElement("span", {
    className: "wp-adminbar__spacer"
  }), /*#__PURE__*/React.createElement("span", {
    className: "wp-adminbar__item"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "bell"
  })), /*#__PURE__*/React.createElement("span", {
    className: "wp-adminbar__user"
  }, "Howdy, Tobias ", /*#__PURE__*/React.createElement("span", {
    className: "wp-adminbar__avatar"
  }, "T"))), /*#__PURE__*/React.createElement("div", {
    className: "wp-body"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "wp-menu"
  }, WP_MENU.map(m => /*#__PURE__*/React.createElement("a", {
    key: m.label,
    className: "wp-menu__item",
    href: "#"
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": m.icon
  }), /*#__PURE__*/React.createElement("span", null, m.label))), /*#__PURE__*/React.createElement("a", {
    className: "wp-menu__item wp-menu__item--active",
    href: "#"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/images/etch-icon.svg",
    alt: "",
    width: "18",
    height: "18",
    style: {
      borderRadius: '4px'
    }
  }), /*#__PURE__*/React.createElement("span", null, "Bricks2Etch"))), /*#__PURE__*/React.createElement("main", {
    className: "wp-content"
  }, children)));
}
window.WpChrome = WpChrome;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/wizard/WpChrome.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.MappingRow = __ds_scope.MappingRow;

__ds_ns.PairBadge = __ds_scope.PairBadge;

__ds_ns.StepRail = __ds_scope.StepRail;

})();
