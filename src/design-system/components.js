/* AimHigh design system — React components (no JSX, React.createElement).
   Sections: brand (Icon, Mascot, Logo) · inputs · navigation · feedback · learning cards · data viz · page shells ·
   Aimi chat (AimiChat, floating + mobile sheet) · exam engine (ReadingTest, ListeningTest, WritingTest, …).
   Everything is exported on window.Aimhigh and as the default export of ./index.js. */
import React from 'react';
import __ICONS from './assets/icons.js';
import __VI from './assets/vi.js';
import __LOGOS from './assets/logos.js';
import __AIMI from './assets/aimi.js';
if (!window.React) window.React = React;
/* @ds-bundle: {"format":4,"namespace":"Aimhigh","components":[{"name":"Logo"},{"name":"Mascot"},{"name":"ProgressPath"},{"name":"Button"},{"name":"IconButton"},{"name":"Input"},{"name":"SearchField"},{"name":"Select"},{"name":"MultiSelect"},{"name":"Checkbox"},{"name":"Radio"},{"name":"EggField"},{"name":"HeroMascotBadge"},{"name":"HeroSkillCluster"},{"name":"PracticeCard"},{"name":"Discussion"},{"name":"TopNav"},{"name":"BlogMega"},{"name":"BottomNav"},{"name":"Tabs"},{"name":"Breadcrumb"},{"name":"Pagination"},{"name":"Dropdown"},{"name":"Badge"},{"name":"StatusPill"},{"name":"Tooltip"},{"name":"Popover"},{"name":"Toast"},{"name":"Progress"},{"name":"Skeleton"},{"name":"AutosaveIndicator"},{"name":"EmptyState"},{"name":"Modal"},{"name":"Drawer"},{"name":"LangSwitch"},{"name":"TestBar"},{"name":"Timer"},{"name":"QuestionNav"},{"name":"AudioPlayer"},{"name":"Recorder"},{"name":"SelectionToolbar"},{"name":"LookupPopover"},{"name":"ModeCard"},{"name":"WritingEditor"},{"name":"FeedbackPanel"},{"name":"AskAimi"},{"name":"SkillCard"},{"name":"TestCard"},{"name":"VocabSetCard"},{"name":"Flashcard"},{"name":"StreakCard"},{"name":"Heatmap"},{"name":"StatTile"},{"name":"GoalCard"},{"name":"ResultCard"},{"name":"ArticleCard"},{"name":"ChartContainer"},{"name":"DataTable"},{"name":"RichTextEditor"},{"name":"Icon"},{"name":"AvatarFrame"},{"name":"TierBadge"},{"name":"Leaderboard"},{"name":"LeagueCard"},{"name":"GameCard"},{"name":"SplitPane"},{"name":"ExamHeader"},{"name":"PartNav"},{"name":"QuestionGroup"},{"name":"ExamPassage"}]} */
(function(){
'use strict';
var ICONS = __ICONS;
var VI = __VI;
var LOGOS = __LOGOS;
var AIMI = __AIMI;
/* AIMHIGH components — classic script, reads window.React. ICONS and AIMI are injected by the build. */
var R = window.React;
var h = R.createElement;
var useState = R.useState, useEffect = R.useEffect, useRef = R.useRef, useId = R.useId || function () { var r = useRef('ah' + Math.random().toString(36).slice(2, 8)); return r.current; };
function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function fmtTime(s) { s = Math.max(0, Math.round(s || 0)); var hh = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60; return (hh ? hh + ':' + pad(m) : m) + ':' + pad(ss); }
function useControlled(value, def, onChange) {
  var st = useState(def); var isC = value !== undefined;
  return [isC ? value : st[0], function (v) { if (!isC) st[1](v); if (onChange) onChange(v); }];
}
function useOutside(ref, open, close) {
  useEffect(function () {
    if (!open) return;
    function onDown(e) { if (ref.current && !ref.current.contains(e.target)) close(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
}

/* ---------------- Icon ---------------- */
function Icon(p) {
  var node = ICONS[p.name]; var size = p.size || 20;
  if (!node) return null;
  return h('svg', {
    className: cx('ah-icon', p.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    strokeWidth: p.strokeWidth || 2, strokeLinecap: 'round', strokeLinejoin: 'round',
    'aria-hidden': p.label ? undefined : true, role: p.label ? 'img' : undefined, 'aria-label': p.label, style: p.style
  }, node.map(function (n, i) { return h(n[0], Object.assign({ key: i }, n[1])); }));
}
Icon.names = function () { return Object.keys(ICONS); };

/* ---------------- Brand ---------------- */
function Mascot(p) {
  var state = AIMI[p.state] ? p.state : 'default'; var size = p.size || 96;
  var label = p.label; var dec = !label;
  return h('span', {
    className: cx('ah-mascot', p.animate && 'ah-anim', p.className), 'data-enter': p.animate ? 'true' : undefined,
    style: Object.assign({ width: size, height: size }, p.style), role: dec ? undefined : 'img', 'aria-label': label, 'aria-hidden': dec ? true : undefined,
    dangerouslySetInnerHTML: { __html: AIMI[state] }
  });
}
Mascot.states = function () { return Object.keys(AIMI); };

function LogoMark(p) {
  var s = p.size || 32;
  return h('span', { className: 'ah-logo-art', 'aria-hidden': true, style: { width: s, height: s }, dangerouslySetInnerHTML: { __html: LOGOS.icon } });
}
var STAR_D = 'M0 -1 L0.2245 -0.309 L0.951 -0.309 L0.363 0.118 L0.588 0.809 L0 0.382 L-0.588 0.809 L-0.363 0.118 L-0.951 -0.309 L-0.2245 -0.309 Z';

/* The lockup: outlined AIM + rising HIGH whose I is Aimi's crest-arrow, Aimi perched on the last H, star target. */
function Logo(p) {
  var v = p.variant || 'full', dark = p.tone === 'dark';
  var key = v === 'icon' || v === 'mark' ? 'icon' : (v === 'stacked' ? 'stacked' : 'full') + (dark ? 'Dark' : '');
  var hgt = p.height || (p.size ? Math.round(p.size * 1.25) : 40);
  var art = h('span', { className: 'ah-logo-art', 'aria-hidden': true, style: { height: hgt }, dangerouslySetInnerHTML: { __html: LOGOS[key] } });
  return h(p.href ? 'a' : 'span', { className: 'ah-logo ah-focusable', href: p.href, 'data-tone': dark ? 'dark' : 'light', role: p.href ? undefined : 'img', 'aria-label': 'AIMHIGH' + (p.href ? ' home' : '') }, art);
}
function StarMark(p) {
  var s = p.size || 20;
  return h('svg', { width: s, height: s, viewBox: '-1.1 -1.1 2.2 2.2', className: 'ah-icon', 'aria-hidden': p.label ? undefined : true, role: p.label ? 'img' : undefined, 'aria-label': p.label },
    h('path', { d: STAR_D, fill: p.filled === false ? 'none' : (p.color || 'var(--chick-600)'), stroke: p.color || 'var(--chick-600)', strokeWidth: p.filled === false ? .14 : .1, strokeLinejoin: 'round' }));
}

/* Signature: the ascending progress path Start ↗ Practice ↗ Improve ↗ Target */
function ProgressPath(p) {
  var steps = p.steps || []; var n = steps.length; var rise = p.rise == null ? 0.72 : p.rise;
  var pts = steps.map(function (s, i) { var x = n > 1 ? i / (n - 1) : .5; var y = n > 1 ? i / (n - 1) * rise : 0; return [x, y]; });
  var cur = -1; steps.forEach(function (s, i) { if (s.state === 'done' || s.state === 'current') cur = i; });
  function poly(a, b) { return pts.slice(a, b + 1).map(function (q) { return (q[0] * 100) + ',' + (100 - q[1] * 100); }).join(' '); }
  return h('div', { className: 'ah-path', style: { '--path-h': (p.height || 200) + 'px' }, role: 'list', 'aria-label': p.label || 'Progress path' },
    h('svg', { className: 'ah-path-line', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': true },
      cur > 0 ? h('polyline', { className: 'ah-path-done', points: poly(0, cur), fill: 'none', strokeWidth: 3, vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round', strokeLinejoin: 'round' }) : null,
      cur < n - 1 ? h('polyline', { className: 'ah-path-todo', points: poly(Math.max(cur, 0), n - 1), fill: 'none', strokeWidth: 2, strokeDasharray: '4 6', vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round' }) : null),
    steps.map(function (s, i) {
      var q = pts[i]; var st = s.state || 'todo';
      var icon = st === 'done' ? h(Icon, { name: 'check', size: 14, strokeWidth: 3 }) : st === 'target' ? h(StarMark, { size: 20, color: 'var(--navy-900)' }) : st === 'current' ? h(Icon, { name: 'arrow-up-right', size: 15, strokeWidth: 2.6 }) : null;
      return h('div', { key: i, role: 'listitem', className: 'ah-path-node', 'data-state': st, style: { left: 'calc(14px + (100% - 28px) * ' + q[0] + ')', bottom: 'calc(14px + (100% - 28px) * ' + q[1] + ')' } },
        st === 'current' && p.mascot !== false ? h('span', { className: 'ah-path-aimi' }, h(Mascot, { state: p.mascotState || 'default', size: p.mascotSize || 56 })) : null,
        h('span', { className: 'ah-path-dot' }, icon),
        h('span', { className: 'ah-path-label' }, s.label, s.detail ? h('small', null, s.detail) : null, h('span', { className: 'ah-sr' }, ' — ' + tr(({ done: 'completed', current: 'you are here', target: 'target', todo: 'not yet' })[st]))));
    }));
}

/* ---------------- Actions ---------------- */
function Button(p) {
  var v = p.variant || 'primary', size = p.size || 'md';
  var rest = Object.assign({}, p); ['variant', 'size', 'icon', 'iconRight', 'loading', 'block', 'children', 'className', 'as'].forEach(function (k) { delete rest[k]; });
  var tag = p.as || (p.href ? 'a' : 'button');
  var isz = size === 'sm' ? 16 : 18;
  return h(tag, Object.assign({ type: tag === 'button' ? 'button' : undefined }, rest, {
    className: cx('ah-btn', 'ah-btn-' + v, size !== 'md' && 'ah-btn-' + size, p.block && 'ah-btn-block', p.className),
    'data-loading': p.loading ? 'true' : undefined, 'aria-busy': p.loading ? true : undefined,
    disabled: tag === 'button' ? (p.disabled || p.loading) && !p.loading ? true : p.disabled : undefined,
    onClick: p.loading ? function (e) { e.preventDefault(); } : p.onClick
  }),
    p.loading ? h('span', { className: 'ah-spinner', 'aria-hidden': true }) : null,
    h('span', { className: 'ah-btn-label', style: { display: 'inline-flex', alignItems: 'center', gap: 8 } },
      p.icon ? h(Icon, { name: p.icon, size: isz }) : null, p.children, p.iconRight ? h(Icon, { name: p.iconRight, size: isz }) : null),
    p.loading ? h('span', { className: 'ah-sr' }, 'Loading') : null);
}

function IconButton(p) {
  var rest = Object.assign({}, p); ['icon', 'label', 'variant', 'size', 'badge', 'className', 'tooltip'].forEach(function (k) { delete rest[k]; });
  return h('button', Object.assign({ type: 'button' }, rest, { className: cx('ah-iconbtn', p.variant && 'ah-iconbtn-' + p.variant, p.size === 'sm' && 'ah-iconbtn-sm', p.className), 'aria-label': p.label, title: p.tooltip === false ? undefined : p.label }),
    h(Icon, { name: p.icon, size: p.size === 'sm' ? 16 : 20 }),
    p.badge ? h('span', { className: 'ah-dotbadge', 'aria-hidden': true }, p.badge) : null);
}

/* ---------------- Forms ---------------- */
function Field(p) {
  var id = p.id;
  return h('div', { className: cx('ah-field', p.className), style: p.style },
    p.label ? h('label', { className: 'ah-label', htmlFor: id }, p.label, p.optional ? h('span', { className: 'ah-opt' }, tr(' (optional)')) : null) : null,
    p.children,
    p.error ? h('p', { className: 'ah-error-text', id: id + '-err', style: { margin: 0 } }, h(Icon, { name: 'circle-alert', size: 16 }), p.error)
      : p.hint ? h('p', { className: 'ah-hint', id: id + '-hint', style: { margin: 0 } }, p.hint) : null);
}

function Input(p) {
  var auto = useId(); var id = p.id || auto;
  var rest = Object.assign({}, p); ['label', 'hint', 'error', 'icon', 'suffix', 'multiline', 'size', 'optional', 'className', 'style'].forEach(function (k) { delete rest[k]; });
  var desc = p.error ? id + '-err' : p.hint ? id + '-hint' : undefined;
  var ctrl = h(p.multiline ? 'textarea' : 'input', Object.assign({ id: id, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': desc }, rest));
  return h(Field, { id: id, label: p.label, hint: p.hint, error: p.error, optional: p.optional, className: p.className, style: p.style },
    h('div', { className: cx('ah-input', p.size === 'sm' && 'ah-input-sm'), 'data-invalid': p.error ? 'true' : undefined, 'data-disabled': p.disabled ? 'true' : undefined, style: p.multiline ? { alignItems: 'flex-start' } : undefined },
      p.icon ? h(Icon, { name: p.icon, size: 18 }) : null, ctrl, p.suffix || null));
}

function SearchField(p) {
  var c = useControlled(p.value, p.defaultValue || '', p.onChange); var auto = useId();
  return h('div', { className: cx('ah-input', p.size === 'sm' && 'ah-input-sm', p.className), role: 'search', style: p.style },
    h(Icon, { name: 'search', size: 18 }),
    h('label', { htmlFor: auto, className: 'ah-sr' }, p.label || tr('Search')),
    h('input', { id: auto, type: 'search', value: c[0], placeholder: p.placeholder || tr('Search'), onChange: function (e) { c[1](e.target.value); }, onKeyDown: function (e) { if (e.key === 'Enter' && p.onSubmit) p.onSubmit(c[0]); } }),
    c[0] ? h('button', { type: 'button', className: 'ah-iconbtn ah-iconbtn-sm', 'aria-label': 'Clear search', onClick: function () { c[1](''); } }, h(Icon, { name: 'x', size: 16 }))
      : p.shortcut ? h('span', { className: 'ah-kbd', 'aria-hidden': true }, p.shortcut) : null);
}

function Select(p) {
  var auto = useId(); var id = p.id || auto;
  var rest = Object.assign({}, p); ['label', 'hint', 'error', 'options', 'placeholder', 'size', 'className', 'style'].forEach(function (k) { delete rest[k]; });
  return h(Field, { id: id, label: p.label, hint: p.hint, error: p.error, className: p.className, style: p.style },
    h('div', { className: cx('ah-input', p.size === 'sm' && 'ah-input-sm'), 'data-invalid': p.error ? 'true' : undefined, 'data-disabled': p.disabled ? 'true' : undefined },
      h('select', Object.assign({ id: id, 'aria-invalid': p.error ? true : undefined }, rest),
        p.placeholder ? h('option', { value: '' }, p.placeholder) : null,
        (p.options || []).map(function (o) { o = typeof o === 'string' ? { value: o, label: o } : o; return h('option', { key: o.value, value: o.value, disabled: o.disabled }, o.label); })),
      h(Icon, { name: 'chevron-down', size: 18, className: 'ah-select-chev' })));
}

function MultiSelect(p) {
  var c = useControlled(p.value, p.defaultValue || [], p.onChange); var open = useState(!!p.defaultOpen); var ref = useRef(null); var auto = useId();
  useOutside(ref, open[0], function () { open[1](false); });
  var opts = (p.options || []).map(function (o) { return typeof o === 'string' ? { value: o, label: o } : o; });
  function toggle(v) { var s = c[0].slice(); var i = s.indexOf(v); if (i >= 0) s.splice(i, 1); else s.push(v); c[1](s); }
  return h(Field, { id: auto, label: p.label, hint: p.hint, error: p.error, className: p.className },
    h('div', { className: 'ah-ms', ref: ref },
      h('div', { className: 'ah-input ah-ms-trigger', role: 'combobox', tabIndex: 0, id: auto, 'aria-expanded': open[0], 'aria-haspopup': 'listbox', 'aria-controls': auto + '-list', onClick: function () { open[1](!open[0]); }, onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); open[1](true); } } },
        c[0].length ? c[0].map(function (v) { var o = opts.find(function (x) { return x.value === v; }) || { label: v }; return h('span', { key: v, className: 'ah-chip' }, o.label, h('button', { type: 'button', 'aria-label': 'Remove ' + o.label, onClick: function (e) { e.stopPropagation(); toggle(v); } }, h(Icon, { name: 'x', size: 14 }))); })
          : h('span', { className: 'ah-ms-place' }, p.placeholder || 'Select…'),
        h(Icon, { name: 'chevron-down', size: 18, className: 'ah-select-chev', style: { marginLeft: 'auto' } })),
      open[0] ? h('div', { className: 'ah-float ah-menu', id: auto + '-list', role: 'listbox', 'aria-multiselectable': true, style: { top: 'calc(100% + 6px)', left: 0, right: 0 } },
        opts.map(function (o) { var on = c[0].indexOf(o.value) >= 0; return h('button', { key: o.value, type: 'button', role: 'option', 'aria-selected': on, className: 'ah-menu-item', onClick: function () { toggle(o.value); } },
          h('span', { className: 'ah-check-box', style: on ? { background: 'var(--blue-600)', borderColor: 'var(--blue-600)' } : null }, on ? h(Icon, { name: 'check', size: 14, strokeWidth: 3, style: { opacity: 1, transform: 'none' } }) : null), o.label, o.meta ? h('span', { className: 'ah-menu-meta' }, o.meta) : null); })) : null));
}

function Checkbox(p) {
  var ref = useRef(null);
  useEffect(function () { if (ref.current) ref.current.indeterminate = !!p.indeterminate; }, [p.indeterminate]);
  var rest = Object.assign({}, p); ['label', 'description', 'indeterminate', 'invalid', 'className'].forEach(function (k) { delete rest[k]; });
  return h('label', { className: cx('ah-check', p.className), 'data-disabled': p.disabled ? 'true' : undefined, 'data-invalid': p.invalid ? 'true' : undefined },
    h('input', Object.assign({ type: 'checkbox', ref: ref, 'aria-invalid': p.invalid ? true : undefined }, rest)),
    h('span', { className: 'ah-check-box' }, h(Icon, { name: p.indeterminate ? 'minus' : 'check', size: 14, strokeWidth: 3 })),
    p.label ? h('span', null, p.label, p.description ? h('span', { className: 'ah-choice-desc' }, p.description) : null) : null);
}

function Radio(p) {
  var rest = Object.assign({}, p); ['label', 'description', 'className'].forEach(function (k) { delete rest[k]; });
  return h('label', { className: cx('ah-radio', p.className), 'data-disabled': p.disabled ? 'true' : undefined },
    h('input', Object.assign({ type: 'radio' }, rest)), h('span', { className: 'ah-radio-dot' }),
    p.label ? h('span', null, p.label, p.description ? h('span', { className: 'ah-choice-desc' }, p.description) : null) : null);
}

function RadioGroup(p) {
  var c = useControlled(p.value, p.defaultValue, p.onChange); var name = useId();
  return h('fieldset', { style: { border: 0, margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: p.variant === 'option' ? 8 : 12 } },
    p.label ? h('legend', { className: 'ah-label', style: { marginBottom: 10, padding: 0 } }, p.label) : null,
    (p.options || []).map(function (o, i) {
      var r = h(Radio, { key: o.value, name: name, value: o.value, checked: c[0] === o.value, disabled: o.disabled || p.disabled, onChange: function () { c[1](o.value); }, label: o.label, description: o.description });
      return p.variant === 'option' ? h('div', { key: o.value, className: 'ah-option' }, h('span', { className: 'ah-option-letter', 'aria-hidden': true }, String.fromCharCode(65 + i)), r) : r;
    }));
}

/* ---------------- Navigation ---------------- */
function Tabs(p) {
  var items = p.items || []; var c = useControlled(p.value, p.defaultValue || (items[0] && items[0].id), p.onChange); var refs = useRef([]);
  function onKey(e, i) {
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault();
    var j = (i + d + items.length) % items.length; c[1](items[j].id); refs.current[j] && refs.current[j].focus();
  }
  return h('div', { role: 'tablist', 'aria-label': p.label, className: cx(p.variant === 'segmented' ? 'ah-seg' : 'ah-tabs', p.className) },
    items.map(function (t, i) {
      var on = c[0] === t.id;
      return h('button', { key: t.id, ref: function (el) { refs.current[i] = el; }, type: 'button', role: 'tab', id: 'tab-' + t.id, 'aria-selected': on, 'aria-controls': p.panelIdPrefix ? p.panelIdPrefix + t.id : undefined, tabIndex: on ? 0 : -1, disabled: t.disabled, className: 'ah-tab', onClick: function () { c[1](t.id); }, onKeyDown: function (e) { onKey(e, i); } },
        t.icon ? h(Icon, { name: t.icon, size: 18 }) : null, t.label, t.count != null ? h('span', { className: 'ah-tab-count ah-num' }, t.count) : null);
    }));
}

function Breadcrumb(p) {
  var items = p.items || [];
  return h('nav', { 'aria-label': 'Breadcrumb' }, h('ol', { className: 'ah-crumbs' }, items.map(function (it, i) {
    var last = i === items.length - 1;
    return h('li', { key: i, style: { display: 'inline-flex', alignItems: 'center', gap: 6 } },
      last ? h('span', { 'aria-current': 'page' }, it.label) : h('a', { href: it.href || '#' }, it.label),
      last ? null : h(Icon, { name: 'chevron-right', size: 14 }));
  })));
}

function Pagination(p) {
  var c = useControlled(p.page, p.defaultPage || 1, p.onChange); var total = p.totalPages || 1; var cur = c[0];
  var pages = []; for (var i = 1; i <= total; i++) { if (i === 1 || i === total || Math.abs(i - cur) <= 1) pages.push(i); else if (pages[pages.length - 1] !== '…') pages.push('…'); }
  return h('nav', { className: 'ah-pager', 'aria-label': 'Pagination' },
    p.summary ? h('span', { className: 'ah-pager-meta' }, p.summary) : null,
    h('button', { type: 'button', 'aria-label': 'Previous page', disabled: cur <= 1, onClick: function () { c[1](cur - 1); } }, h(Icon, { name: 'chevron-left', size: 18 })),
    pages.map(function (n, i) { return n === '…' ? h('span', { key: 'g' + i, className: 'ah-pager-gap' }, '…') : h('button', { key: n, type: 'button', 'aria-current': n === cur ? 'page' : undefined, 'aria-label': 'Page ' + n, onClick: function () { c[1](n); } }, n); }),
    h('button', { type: 'button', 'aria-label': 'Next page', disabled: cur >= total, onClick: function () { c[1](cur + 1); } }, h(Icon, { name: 'chevron-right', size: 18 })));
}

function Dropdown(p) {
  var open = useState(!!p.defaultOpen); var ref = useRef(null); var id = useId();
  useOutside(ref, open[0], function () { open[1](false); });
  var trigger = p.trigger ? p.trigger({ open: open[0], toggle: function () { open[1](!open[0]); }, id: id })
    : h(Button, { variant: 'secondary', size: p.size || 'md', iconRight: 'chevron-down', 'aria-haspopup': 'menu', 'aria-expanded': open[0], 'aria-controls': id, onClick: function () { open[1](!open[0]); } }, p.label || 'Options');
  return h('div', { ref: ref, style: { position: 'relative', display: 'inline-block' } }, trigger,
    open[0] ? h('div', { className: 'ah-float ah-menu', role: 'menu', id: id, style: Object.assign({ top: 'calc(100% + 6px)' }, p.align === 'end' ? { right: 0 } : { left: 0 }), onKeyDown: function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault(); var its = e.currentTarget.querySelectorAll('[role^=menuitem]:not([aria-disabled=true])'); var a = Array.prototype.indexOf.call(its, document.activeElement); var n = its[(a + (e.key === 'ArrowDown' ? 1 : -1) + its.length) % its.length]; n && n.focus(); } },
      (p.items || []).map(function (it, i) {
        if (it.divider) return h('div', { key: i, className: 'ah-menu-sep', role: 'separator' });
        if (it.href) return h('a', { key: i, href: it.href, role: 'menuitem', className: 'ah-menu-item', 'data-danger': it.danger ? 'true' : undefined, onClick: function () { open[1](false); it.onSelect && it.onSelect(); } },
          it.icon ? h(Icon, { name: it.icon, size: 18 }) : null, it.label);
        return h('button', { key: i, type: 'button', role: it.checked != null ? 'menuitemradio' : 'menuitem', 'aria-checked': it.checked != null ? !!it.checked : undefined, className: 'ah-menu-item', 'data-danger': it.danger ? 'true' : undefined, 'aria-disabled': it.disabled ? 'true' : undefined,
          onClick: function () { if (it.disabled) return; open[1](false); it.onSelect && it.onSelect(); } },
          it.icon ? h(Icon, { name: it.icon, size: 18 }) : null, it.label, it.checked ? h(Icon, { name: 'check', size: 16, className: 'ah-menu-meta' }) : it.meta ? h('span', { className: 'ah-menu-meta' }, it.meta) : null);
      })) : null);
}

/* ---------------- Language (VI / EN) ---------------- */
var LangCtx = R.createContext({ lang: 'vi', setLang: function () {} });
var LAST_LANG = 'vi';
function LangProvider(p) {
  var st = useState(function () { try { var v = localStorage.getItem('ah-lang'); return v === 'en' || v === 'vi' ? v : (p.defaultLang || 'vi'); } catch (e) { return p.defaultLang || 'vi'; } });
  function set(l) { st[1](l); try { localStorage.setItem('ah-lang', l); } catch (e) { } if (p.onChange) p.onChange(l); }
  var lang = p.lang || st[0]; LAST_LANG = lang;
  useEffect(function () { try { document.documentElement.lang = lang; } catch (e) { } }, [lang]);
  return h(LangCtx.Provider, { value: { lang: lang, setLang: set } }, p.children);
}
function useLang() { return R.useContext(LangCtx); }
/* tr: built-in component strings. Reads the language from context during render; falls back to the last language elsewhere. */
function tr(s, vars) {
  var lang; try { lang = R.useContext(LangCtx).lang; } catch (e) { lang = LAST_LANG; }
  var out = lang === 'en' ? s : (VI[s] != null ? VI[s] : s);
  if (vars) Object.keys(vars).forEach(function (k) { out = out.split('{' + k + '}').join(vars[k]); });
  return out;
}
/* T: product copy written as a pair. IELTS terms stay English in both languages. */
function T(p) { var lang = useLang().lang; return h('span', { lang: lang }, lang === 'en' ? (p.en != null ? p.en : p.vi) : p.vi); }
function tx(lang, vi, en) { return lang === 'en' ? en : vi; }
function useT() { var lang = useLang().lang; return function (vi, en) { return lang === 'en' ? (en != null ? en : vi) : vi; }; }
var LANGS = [{ id: 'vi', label: 'VI', title: 'Tiếng Việt' }, { id: 'en', label: 'EN', title: 'English' }];
function LangSwitch(p) {
  var c = useLang();
  return h('div', { className: cx('ah-langswitch', p.tone === 'dark' && 'ah-langswitch-dark'), role: 'radiogroup', 'aria-label': 'Ngôn ngữ / Language' },
    p.compact ? null : h(Icon, { name: 'languages', size: 16 }),
    LANGS.map(function (l) { return h('button', { key: l.id, type: 'button', role: 'radio', 'aria-checked': c.lang === l.id, title: l.title, onClick: function () { c.setLang(l.id); } }, l.label); }));
}

var NAV = [{ id: 'practice', label: 'Practice', vi: 'Luyện đề', href: '/practice', icon: 'layout-grid' }, { id: 'vocabulary', label: 'Vocabulary', vi: 'Từ vựng', href: '/vocabulary', icon: 'layers' }, { id: 'progress', label: 'Progress', vi: 'Tiến bộ', href: '/progress', icon: 'trending-up' }, { id: 'blog', label: 'Blog', vi: 'Góc kiến thức', href: '/blog', icon: 'book-open' }];
function accountItems(user, admin) {
  return admin ? [
    { label: tr('Student view'), icon: 'graduation-cap', href: '/dashboard' },
    { divider: true },
    { label: tr('Log out'), icon: 'log-out', href: '/logout', danger: true }] : [
    { label: tr('Profile & settings'), icon: 'user', href: '/profile' },
    { label: tr('History'), icon: 'history', href: '/history' },
    { label: tr('Saved'), icon: 'bookmark', href: '/bookmarks' },
    { divider: true },
    { label: tr('Content admin (CMS)'), icon: 'layout-grid', href: '/admin' },
    { label: tr('Teacher review'), icon: 'pen-line', href: '/teacher' },
    { divider: true },
    { label: tr('Log out'), icon: 'log-out', href: '/logout', danger: true }];
}
/* BlogMega — hover / keyboard mega menu under "Góc kiến thức": sections on the left, an accordion of topic links in the middle, a featured-article carousel on the right. */
var MEGA = [
  { id: 'hub', icon: 'book-open', vi: 'Góc kiến thức', en: 'Knowledge Hub', all: '/blog', groups: [
    { vi: 'Kỹ năng IELTS', en: 'IELTS Skills', slug: 'ielts-skills', items: [['Reading', 'reading'], ['Listening', 'listening'], ['Writing Task 1', 'writing-task-1'], ['Writing Task 2', 'writing-task-2'], ['Speaking', 'speaking']] },
    { vi: 'Từ vựng', en: 'Vocabulary', slug: 'vocabulary', items: [[['Theo chủ đề', 'By topic'], 'topics'], ['Collocation', 'collocation'], [['Từ nối', 'Linking words'], 'linking-words'], ['Academic Word List', 'awl'], [['Idiom cho Speaking', 'Idioms for Speaking'], 'idioms']] },
    { vi: 'Ngữ pháp', en: 'Grammar', slug: 'grammar', items: [[['Các thì', 'Tenses'], 'tenses'], [['Câu phức', 'Complex sentences'], 'complex'], [['Mạo từ', 'Articles'], 'articles'], [['Câu bị động', 'Passive voice'], 'passive'], [['Mệnh đề quan hệ', 'Relative clauses'], 'relative']] },
    { vi: 'Cách học & Mẹo thi', en: 'Study strategy & Exam tips', slug: 'study', items: [[['Lộ trình tự học', 'Self-study plans'], 'plans'], [['Quản lý thời gian', 'Time management'], 'time'], [['Bẫy trong Listening', 'Listening traps'], 'traps'], [['Chuẩn bị ngày thi', 'Exam day'], 'exam-day']] }] },
  { id: 'news', icon: 'newspaper', vi: 'Tin tức IELTS', en: 'IELTS news', all: '/blog/c/news', groups: [
    { vi: 'Cập nhật kỳ thi', en: 'Exam updates', slug: 'exam-updates', items: [[['Lịch thi', 'Test dates'], 'dates'], [['Thi trên máy', 'Computer-delivered'], 'computer'], [['Thay đổi định dạng', 'Format changes'], 'format'], [['Chủ đề Speaking mới', 'New Speaking topics'], 'speaking-topics']] },
    { vi: 'Câu chuyện học viên', en: 'Learner stories', slug: 'stories', items: [[['Từ 5.0 lên 6.5', 'From 5.0 to 6.5'], '5-to-65'], [['Tự học tại nhà', 'Studying at home'], 'self-study'], [['Vừa đi làm vừa học', 'Studying while working'], 'working']] },
    { vi: 'Cập nhật AimHigh', en: 'AimHigh updates', slug: 'aimhigh', items: [[['Tính năng mới', 'New features'], 'features'], [['Đề mới trong tuần', 'New tests this week'], 'new-tests']] }] }];
var MEGA_FEAT = [
  { cat: 'Study Strategy', slug: 'lo-trinh-5-len-65', vi: 'Lộ trình tự học IELTS từ 5.0 lên 6.5 trong 12 tuần', en: 'A 12-week self-study plan from Band 5.0 to 6.5', kvi: 'Mỗi ngày 20 phút, ưu tiên Reading và từ vựng trong 4 tuần đầu.', ken: '20 minutes a day, Reading and vocabulary first for four weeks.' },
  { cat: 'IELTS Skills', slug: 'matching-headings', vi: 'Matching Headings: đọc ý chính của đoạn, đừng săn từ khoá', en: 'Matching Headings: read for the main idea, not keywords', kvi: '3 bước tìm ý chính trong khoảng 60 giây mỗi đoạn.', ken: 'Three steps to find the main idea in about a minute per paragraph.' },
  { cat: 'Vocabulary', slug: '20-dong-tu-task-2', vi: '20 động từ giúp bài Writing Task 2 “sang” hơn', en: '20 verbs that lift your Writing Task 2', kvi: 'Thay “make, get, have” bằng động từ chính xác, kèm câu mẫu.', ken: 'Swap “make, get, have” for precise verbs, with model sentences.' },
  { cat: 'Exam Tips', slug: 'speaking-part-2-1-phut', vi: 'Speaking Part 2: dùng 1 phút chuẩn bị thế nào', en: 'Speaking Part 2: using your one minute', kvi: 'Ghi 4 từ khoá theo gợi ý, nói theo thứ tự quá khứ → cảm nhận.', ken: 'Note four keywords from the prompts; talk past → feelings.' }];
function BlogMega(p) {
  var lang = useLang().lang; var L = function (v, e) { return lang === 'en' ? e : v; };
  var sec = useState(0); var acc = useState(0); var slide = useState(0);
  var S = MEGA[sec[0]]; var f = MEGA_FEAT[slide[0]];
  function lbl(x) { return Array.isArray(x) ? L(x[0], x[1]) : x; }
  return h('div', { id: p.id, className: 'ah-mega', role: 'region', 'aria-label': L('Góc kiến thức', 'Knowledge Hub'), onMouseEnter: p.onEnter, onMouseLeave: p.onLeave,
    onKeyDown: function (e) { if (e.key === 'Escape') { e.stopPropagation(); p.onClose && p.onClose(true); } } },
    h('ul', { className: 'ah-mega-secs' }, MEGA.map(function (m, i) {
      return h('li', { key: m.id }, h('button', { type: 'button', className: 'ah-mega-sec ah-focusable', 'aria-current': sec[0] === i ? 'true' : undefined, onMouseEnter: function () { sec[1](i); acc[1](0); }, onFocus: function () { sec[1](i); acc[1](0); }, onClick: function () { sec[1](i); acc[1](0); } },
        h(Icon, { name: m.icon, size: 18 }), h('span', null, L(m.vi, m.en)), h(Icon, { name: 'chevron-right', size: 16, className: 'ah-mega-chev' })));
    })),
    h('div', { className: 'ah-mega-mid', key: S.id }, S.groups.map(function (g, i) {
      var open = acc[0] === i; var gid = (p.id || 'mega') + '-g' + sec[0] + i;
      return h('div', { key: g.slug, className: 'ah-mega-grp', 'data-open': open ? 'true' : undefined },
        h('button', { type: 'button', className: 'ah-mega-grp-h ah-focusable', 'aria-expanded': open, 'aria-controls': gid, onClick: function () { acc[1](open ? -1 : i); } }, h('span', null, L(g.vi, g.en)), h(Icon, { name: 'chevron-down', size: 18 })),
        open ? h('div', { id: gid, className: 'ah-mega-grp-b' },
          h('ul', { className: 'ah-mega-links' }, g.items.map(function (it) { return h('li', { key: it[1] }, h('a', { href: '/blog/c/' + g.slug + '/' + it[1], className: 'ah-focusable' }, lbl(it[0]))); })),
          h('a', { href: '/blog/c/' + g.slug, className: 'ah-mega-all ah-focusable' }, L('Xem tất cả', 'See all'), h(Icon, { name: 'arrow-right', size: 15 }))) : null);
    })),
    h('aside', { className: 'ah-mega-feat', 'aria-roledescription': 'carousel', 'aria-label': L('Bài viết nổi bật', 'Featured articles') },
      h('a', { href: '/blog/a/' + f.slug, className: 'ah-mega-card ah-focusable', key: f.slug, 'aria-label': L(f.vi, f.en) + ' (' + (slide[0] + 1) + '/' + MEGA_FEAT.length + ')' },
        h('div', { className: 'ah-mega-cover' }, h(CoverArt, { category: f.cat }), h('span', { className: 'ah-mega-cat' }, CAT_VI[f.cat] && lang !== 'en' ? CAT_VI[f.cat] : f.cat)),
        h('b', { className: 'ah-mega-title' }, L(f.vi, f.en)),
        h('span', { className: 'ah-mega-key' }, h('strong', null, L('Những điểm chính: ', 'Key points: ')), L(f.kvi, f.ken))),
      h('div', { className: 'ah-mega-ctl' },
        h('div', { className: 'ah-mega-dots' }, MEGA_FEAT.map(function (x, i) { return h('button', { key: i, type: 'button', className: 'ah-mega-dot', 'aria-label': L('Bài ', 'Article ') + (i + 1), 'aria-current': slide[0] === i ? 'true' : undefined, onClick: function () { slide[1](i); } }); })),
        h(IconButton, { icon: 'chevron-left', size: 'sm', label: L('Bài trước', 'Previous article'), onClick: function () { slide[1]((slide[0] + MEGA_FEAT.length - 1) % MEGA_FEAT.length); } }),
        h(IconButton, { icon: 'chevron-right', size: 'sm', label: L('Bài tiếp', 'Next article'), onClick: function () { slide[1]((slide[0] + 1) % MEGA_FEAT.length); } }))));
}
var CAT_VI = { 'IELTS Skills': 'Kỹ năng IELTS', Vocabulary: 'Từ vựng', Grammar: 'Ngữ pháp', 'Study Strategy': 'Cách học', 'Exam Tips': 'Mẹo thi' };

function TopNav(p) {
  var user = p.user; var hid = useState(false);
  var mega = useState(!!p.megaOpen); var tm = useRef(null); var megaId = useId(); var blogRef = useRef(null);
  function openSoon() { clearTimeout(tm.current); tm.current = setTimeout(function () { mega[1](true); }, 90); }
  function closeSoon() { clearTimeout(tm.current); tm.current = setTimeout(function () { mega[1](false); }, 160); }
  function closeNow(refocus) { clearTimeout(tm.current); mega[1](false); if (refocus && blogRef.current) blogRef.current.focus(); }
  useEffect(function () { return function () { clearTimeout(tm.current); }; }, []);
  useEffect(function () { if (!mega[0]) return; function k(e) { if (e.key === 'Escape') closeNow(true); } document.addEventListener('keydown', k); return function () { document.removeEventListener('keydown', k); }; }, [mega[0]]);
  useEffect(function () {
    if (p.autoHide === false) return;
    var last = window.scrollY || 0;
    function onScroll() { var y = window.scrollY || 0; if (Math.abs(y - last) < 6) return; hid[1](y > 80 && y > last); last = y; }
    window.addEventListener('scroll', onScroll, { passive: true });
    return function () { window.removeEventListener('scroll', onScroll); };
  }, [p.autoHide]);
  var fl = !!p.floating;
  var lead = [
    h(IconButton, { key: 'm', icon: 'menu', label: tr('Open menu'), size: 'sm', className: 'ah-menu-btn', onClick: p.onMenu }),
    h(Logo, { key: 'l', href: user ? '/dashboard' : '/', height: fl ? 26 : 32 }),
    h('nav', { key: 'n', className: 'ah-nav', 'aria-label': 'Main' }, NAV.map(function (n) {
      if (n.id !== 'blog' || p.mega === false) return h('a', { key: n.id, href: n.href, 'aria-current': p.active === n.id ? 'page' : undefined, onMouseEnter: function () { closeNow(); } }, h(T, { vi: n.vi, en: n.label }));
      return h('a', { key: n.id, ref: blogRef, href: n.href, className: 'ah-nav-mega', 'aria-current': p.active === n.id ? 'page' : undefined, 'aria-expanded': mega[0], 'aria-controls': megaId, 'data-open': mega[0] ? 'true' : undefined,
        onMouseEnter: openSoon, onMouseLeave: closeSoon,
        onKeyDown: function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); clearTimeout(tm.current); mega[1](true); setTimeout(function () { var el = document.getElementById(megaId); var b = el && el.querySelector('button, a'); b && b.focus(); }, 0); } } },
        h(T, { vi: n.vi, en: n.label }), h(Icon, { name: 'chevron-down', size: 14, className: 'ah-nav-caret' }));
    }))];
  return h('header', { className: cx('ah-topnav', fl && 'ah-topnav-float'), 'data-hidden': hid[0] ? 'true' : undefined, onFocus: function () { hid[1](false); }, onBlur: function (e) { if (mega[0] && !e.currentTarget.contains(e.relatedTarget)) closeSoon(); } },
    mega[0] ? h(BlogMega, { id: megaId, onEnter: function () { clearTimeout(tm.current); }, onLeave: closeSoon, onClose: closeNow }) : null,
    h('div', { className: 'ah-topnav-in' },
    fl ? h('div', { className: 'ah-float-l' }, lead) : lead,
    h('div', { className: 'ah-topnav-tools' },
      p.langSwitch === false ? null : h(LangSwitch, { compact: true }),
      h(IconButton, { icon: 'search', label: tr('Search tests, words, articles (press /)'), size: 'sm', className: 'ah-topnav-search', onClick: p.onSearch }),
      user ? [
        h('button', { key: 's', type: 'button', className: 'ah-streakchip ah-focusable', 'aria-label': (p.streak || 0) + '-day streak' + (p.goalDone ? ', today\u2019s goal complete' : ', today\u2019s goal not complete yet'), onClick: p.onStreak },
          h(Icon, { name: 'flame', size: 16 }), h('span', { className: 'ah-num' }, p.streak || 0)),
        h(IconButton, { key: 'a', icon: 'sparkles', label: tr('Ask Aimi'), size: 'sm', className: 'ah-topnav-ask', onClick: p.onAskAimi }),
        h(IconButton, { key: 'b', icon: 'bell', label: tr('Notifications') + (p.unread ? ' (' + p.unread + ' unread)' : ''), size: 'sm', badge: p.unread || null, className: 'ah-topnav-bell', onClick: p.onNotifications }),
        h(Dropdown, { key: 'u', align: 'end', items: accountItems(user), trigger: function (tg) { return h('button', { type: 'button', className: 'ah-avatar ah-focusable', 'aria-label': tr('Account: ') + user.name, 'aria-haspopup': 'menu', 'aria-expanded': tg.open, 'aria-controls': tg.id, onClick: tg.toggle }, user.initials || user.name.slice(0, 1)); } })
      ] : [h(Button, { key: 'l', variant: 'ghost', size: 'sm', href: '/login' }, h(T, { vi: 'Đăng nhập', en: tr('Log in') })), h(Button, { key: 'r', size: 'sm', href: '/register' }, h(T, { vi: 'Bắt đầu luyện tập', en: tr('Start Practicing') }))])));
}

function BottomNav(p) {
  var items = [{ id: 'dashboard', label: tr('Home'), href: '/dashboard', icon: 'house' }, NAV[0], { id: 'ask', label: tr('Ask Aimi'), href: '#ask', ask: true }, NAV[1], NAV[2]];
  return h(R.Fragment, null, h('nav', { className: 'ah-bottomnav', 'aria-label': 'Main' }, items.map(function (n) {
    return h('a', { key: n.id, href: n.href, className: cx('ah-focusable', n.ask && 'ah-bn-ask'), 'aria-current': p.active === n.id ? 'page' : undefined, onClick: n.ask ? function (e) { e.preventDefault(); if (p.onAskAimi) p.onAskAimi(); else window.dispatchEvent(new CustomEvent('ah-chat')); } : undefined },
      n.ask ? h('span', { className: 'ah-bn-bubble' }, h(Mascot, { state: 'ai', size: 34 })) : h(Icon, { name: n.icon, size: 22 }), n.vi ? h(T, { vi: n.vi, en: n.label }) : tr(n.label));
  })), p.chat === false ? null : h(AimiChat, { mobile: true, context: p.active }));
}

/* ---------------- Feedback ---------------- */
function Badge(p) {
  return h('span', { className: cx('ah-badge', p.tone && 'ah-badge-' + p.tone, p.className) }, p.icon ? h(Icon, { name: p.icon, size: 14 }) : null, p.children);
}
var SKILL = { reading: { label: 'Reading', icon: 'book-open' }, listening: { label: 'Listening', icon: 'headphones' }, writing: { label: 'Writing', icon: 'pen-line' }, speaking: { label: 'Speaking', icon: 'mic' } };
function SkillBadge(p) { var s = SKILL[p.skill] || SKILL.reading; return h(Badge, { tone: p.skill, icon: s.icon }, p.children || s.label); }

var STATUS = {
  draft: ['draft', 'Draft'], published: ['success', 'Published'], archived: ['neutral', 'Archived'], scheduled: ['blue', 'Scheduled'],
  'not-started': ['neutral', 'Not started'], 'in-progress': ['blue', 'In progress'], completed: ['success', 'Completed'], submitted: ['blue', 'Submitted'],
  processing: ['warning', 'Feedback processing', true], 'feedback-ready': ['success', 'Feedback ready'], 'feedback-failed': ['error', 'Feedback unavailable'],
  'awaiting-review': ['warning', 'Awaiting teacher review'], reviewed: ['success', 'Reviewed'], active: ['success', 'Active'], suspended: ['error', 'Suspended'], due: ['warning', 'Due today']
};
function StatusPill(p) {
  var s = STATUS[p.status] || ['neutral', p.status];
  return h('span', { className: 'ah-pill', 'data-tone': s[0], role: 'status' }, h('span', { className: 'ah-pill-dot', 'data-pulse': s[2] ? 'true' : undefined, 'aria-hidden': true }), p.children || tr(s[1]));
}
StatusPill.statuses = function () { return Object.keys(STATUS); };

function Tooltip(p) {
  var o = useState(!!p.defaultOpen); var id = useId();
  var child = R.cloneElement(R.Children.only(p.children), { 'aria-describedby': id });
  return h('span', { style: { position: 'relative', display: 'inline-flex' }, onMouseEnter: function () { o[1](true); }, onMouseLeave: function () { o[1](!!p.defaultOpen); }, onFocus: function () { o[1](true); }, onBlur: function () { o[1](!!p.defaultOpen); }, onKeyDown: function (e) { if (e.key === 'Escape') o[1](false); } },
    child, h('span', { role: 'tooltip', id: id, className: 'ah-tooltip', 'data-place': p.placement || 'top', style: o[0] ? null : { display: 'none' } }, p.title ? h('b', null, p.title) : null, p.content));
}

function Popover(p) {
  var c = useControlled(p.open, !!p.defaultOpen, p.onOpenChange); var ref = useRef(null); var id = useId();
  useOutside(ref, c[0], function () { c[1](false); });
  return h('div', { ref: ref, style: { position: 'relative', display: 'inline-block' } },
    p.trigger ? p.trigger({ open: c[0], toggle: function () { c[1](!c[0]); }, id: id }) : null,
    c[0] ? h('div', { className: cx('ah-float', p.bare ? null : 'ah-popover', p.className), role: 'dialog', 'aria-label': p.label || p.title, id: id, style: Object.assign({ top: 'calc(100% + 8px)', left: 0 }, p.style) },
      p.title ? h('h4', { className: 'ah-popover-title' }, p.title) : null, p.children) : null);
}

var TONE_ICON = { info: 'info', success: 'circle-check', warning: 'triangle-alert', error: 'circle-alert' };
function Toast(p) {
  var tone = p.tone || 'info';
  return h('div', { className: 'ah-toast', 'data-tone': tone, role: tone === 'error' ? 'alert' : 'status' },
    h('span', { className: 'ah-toast-icon' }, h(Icon, { name: p.icon || TONE_ICON[tone], size: 18 })),
    h('div', { className: 'ah-toast-body' }, h('p', { className: 'ah-toast-title' }, p.title), p.description ? h('p', { className: 'ah-toast-desc' }, p.description) : null,
      p.actions ? h('div', { className: 'ah-toast-actions' }, p.actions.map(function (a, i) { return h('button', { key: i, type: 'button', className: 'ah-link', onClick: a.onClick }, a.label); })) : null),
    p.onClose ? h(IconButton, { icon: 'x', label: tr('Dismiss'), size: 'sm', onClick: p.onClose }) : null);
}

function Progress(p) {
  var max = p.max || 100; var pct = Math.max(0, Math.min(100, (p.value || 0) / max * 100));
  return h('div', { className: 'ah-progress', style: p.style },
    p.label || p.valueLabel ? h('div', { className: 'ah-progress-head' }, h('span', null, p.label), h('span', { className: 'ah-num' }, p.valueLabel != null ? p.valueLabel : Math.round(pct) + '%')) : null,
    h('div', { className: cx('ah-track', p.size && 'ah-track-' + p.size), role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': p.value || 0, 'aria-label': p.label || p.ariaLabel || tr('Progress'), 'aria-valuetext': p.valueLabel },
      h('div', { className: 'ah-fill', 'data-tone': p.tone, style: { width: pct + '%' } })));
}

function ProgressRing(p) {
  var size = p.size || 88, sw = p.stroke || 8, r = (size - sw) / 2, C = 2 * Math.PI * r, max = p.max || 100, pct = Math.max(0, Math.min(1, (p.value || 0) / max));
  var st = useState(0); useEffect(function () { var t = setTimeout(function () { st[1](pct); }, 30); return function () { clearTimeout(t); }; }, [pct]);
  return h('div', { className: 'ah-ring', 'data-tone': p.tone, style: { width: size, height: size }, role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': p.value || 0, 'aria-label': p.label || tr('Progress'), 'aria-valuetext': p.valueText },
    h('svg', { width: size, height: size, 'aria-hidden': true },
      h('circle', { className: 'ah-ring-track', cx: size / 2, cy: size / 2, r: r, fill: 'none', strokeWidth: sw }),
      h('circle', { className: 'ah-ring-fill', cx: size / 2, cy: size / 2, r: r, fill: 'none', strokeWidth: sw, strokeLinecap: 'round', strokeDasharray: C, strokeDashoffset: C * (1 - st[0]) })),
    h('div', { className: 'ah-ring-center' }, p.children));
}

function Skeleton(p) {
  if (p.lines) return h('div', { 'aria-hidden': true, style: { display: 'flex', flexDirection: 'column', gap: 8 } }, Array.from({ length: p.lines }).map(function (_, i) { return h('span', { key: i, className: 'ah-skel', style: { height: p.height || 12, width: i === p.lines - 1 ? '60%' : '100%' } }); }));
  return h('span', { className: 'ah-skel', 'aria-hidden': true, style: { width: p.width || '100%', height: p.height || 16, borderRadius: p.circle ? '50%' : p.radius } });
}
function SkeletonCard(p) {
  return h('div', { className: 'ah-card', style: { padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }, role: 'status', 'aria-label': p.label || 'Loading' },
    h('div', { style: { display: 'flex', gap: 8 } }, h(Skeleton, { width: 84, height: 24, radius: 6 }), h(Skeleton, { width: 64, height: 24, radius: 6 })),
    h(Skeleton, { width: '80%', height: 18 }), h(Skeleton, { lines: 2 }),
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border)' } }, h(Skeleton, { width: 90, height: 14 }), h(Skeleton, { width: 84, height: 36, radius: 8 })));
}

var AUTOSAVE = { saving: ['loader-circle', 'Saving…'], saved: ['cloud', 'Saved'], offline: ['cloud-off', 'Offline — saved on this device'], failed: ['cloud-alert', 'Save failed'] };
function AutosaveIndicator(p) {
  var s = AUTOSAVE[p.state] || AUTOSAVE.saved;
  var label = p.state === 'saved' && p.savedAt ? tr('Saved ') + p.savedAt : tr(s[1]);
  return h('span', { className: 'ah-autosave', 'data-state': p.state || 'saved', role: 'status', 'aria-live': 'polite' },
    h(Icon, { name: s[0], size: 16, className: p.state === 'saving' ? 'ah-spin' : undefined }), label,
    p.state === 'failed' && p.onRetry ? h('button', { type: 'button', className: 'ah-link', style: { fontSize: 13, color: 'inherit', textDecoration: 'underline' }, onClick: p.onRetry }, tr('Retry')) : null);
}

function EmptyState(p) {
  return h('div', { className: cx('ah-empty', p.compact && 'ah-empty-compact'), 'data-tone': p.tone, role: p.tone === 'error' ? 'alert' : undefined },
    p.mascot !== false ? h('div', { className: 'ah-empty-art' }, h(Mascot, { state: p.mascot || 'empty', size: p.compact ? 64 : 120, animate: !p.compact })) : null,
    h('div', { style: p.compact ? { flex: 1 } : { display: 'contents' } },
      h('h3', { className: 'ah-empty-title' }, p.title), p.description ? h('p', { className: 'ah-empty-desc' }, p.description) : null,
      p.action || p.secondaryAction ? h('div', { className: 'ah-empty-actions' }, p.action ? h(Button, Object.assign({ size: p.compact ? 'sm' : 'md' }, p.action), p.action.label) : null, p.secondaryAction ? h(Button, Object.assign({ variant: 'secondary', size: p.compact ? 'sm' : 'md' }, p.secondaryAction), p.secondaryAction.label) : null) : null));
}

/* ---------------- Overlays ---------------- */
function useDialog(open, onClose, ref) {
  useEffect(function () {
    if (!open) return; var prev = document.activeElement;
    var el = ref.current; var f = el && el.querySelector('[data-autofocus], button, [href], input, select, textarea'); f && f.focus();
    function key(e) { if (e.key === 'Escape' && onClose) onClose(); if (e.key === 'Tab' && el) { var q = el.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'); if (!q.length) return; var a = q[0], b = q[q.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } } }
    document.addEventListener('keydown', key); return function () { document.removeEventListener('keydown', key); prev && prev.focus && prev.focus(); };
  }, [open]);
}
function Modal(p) {
  var ref = useRef(null); var id = useId(); useDialog(p.open, p.onClose, ref);
  if (!p.open) return null;
  return h('div', { className: 'ah-scrim', onMouseDown: function (e) { if (e.target === e.currentTarget && p.dismissible !== false && p.onClose) p.onClose(); } },
    h('div', { ref: ref, className: cx('ah-modal', p.size && 'ah-modal-' + p.size), role: p.tone === 'danger' ? 'alertdialog' : 'dialog', 'aria-modal': true, 'aria-labelledby': id },
      h('div', { className: 'ah-modal-head' }, p.icon ? h('span', { className: 'ah-toast-icon', style: Object.assign({ width: 40, height: 40, borderRadius: 12 }, p.tone === 'danger' ? { background: 'var(--error-50)', color: 'var(--error-600)' } : null) }, h(Icon, { name: p.icon, size: 22 })) : null,
        h('div', { style: { flex: 1 } }, h('h2', { className: 'ah-modal-title', id: id }, p.title), p.description ? h('p', { className: 'ah-modal-desc' }, p.description) : null),
        p.onClose ? h(IconButton, { icon: 'x', label: tr('Close'), size: 'sm', onClick: p.onClose }) : null),
      p.children ? h('div', { className: 'ah-modal-body' }, p.children) : null,
      p.footer ? h('div', { className: 'ah-modal-foot' }, p.footer) : null));
}
function Drawer(p) {
  var ref = useRef(null); var id = useId(); useDialog(p.open, p.onClose, ref);
  if (!p.open) return null;
  return h('div', { className: cx('ah-scrim ah-drawer-scrim', p.side === 'bottom' && 'ah-drawer-bottom'), onMouseDown: function (e) { if (e.target === e.currentTarget && p.onClose) p.onClose(); } },
    h('aside', { ref: ref, className: 'ah-drawer', role: 'dialog', 'aria-modal': true, 'aria-labelledby': id, style: p.width ? { width: p.width } : null },
      h('div', { className: 'ah-drawer-head' }, p.icon || null, h('h2', { className: 'ah-drawer-title', id: id }, p.title), p.onClose ? h(IconButton, { icon: 'x', label: tr('Close'), onClick: p.onClose }) : null),
      h('div', { className: 'ah-drawer-body' }, p.children), p.footer ? h('div', { className: 'ah-drawer-foot' }, p.footer) : null));
}

/* ---------------- Test experience ---------------- */
function TestBar(p) {
  var exam = p.mode === 'exam';
  return h('header', { className: cx('ah-bar', exam && 'ah-on-dark'), 'data-mode': p.mode || 'practice' },
    h(IconButton, { icon: 'x', label: exam ? tr('Leave test') : tr('Exit practice'), onClick: p.onExit }),
    h('div', { style: { display: 'flex', flexDirection: 'column', minWidth: 0 } }, h('span', { className: 'ah-bar-title' }, p.title)),
    exam ? null : h(Badge, { tone: 'yellow', icon: 'sparkles' }, tr('Practice Mode')),
    h('div', { className: 'ah-bar-mid' }, p.timer || null, p.progress ? h('span', { className: 'ah-bar-progress ah-num' }, p.progress) : null),
    h('div', { className: 'ah-bar-right' }, h(AutosaveIndicator, { state: p.saveState || 'saved', savedAt: p.savedAt, onRetry: p.onRetry }), p.actions || null));
}

function Timer(p) {
  var st = useState(p.seconds); var running = p.running && p.state !== 'paused';
  useEffect(function () { st[1](p.seconds); }, [p.seconds]);
  useEffect(function () { if (!running) return; var t = setInterval(function () { st[1](function (s) { return Math.max(0, s - 1); }); }, 1000); return function () { clearInterval(t); }; }, [running]);
  var s = p.running ? st[0] : p.seconds; var warn = p.warnAt == null ? 300 : p.warnAt; var crit = p.criticalAt == null ? 60 : p.criticalAt;
  var level = s <= crit ? 'critical' : s <= warn ? 'low' : 'ok';
  var announce = level === 'ok' ? '' : (level === 'low' ? Math.ceil(s / 60) + ' minutes remaining' : tr('Less than one minute remaining'));
  return h('div', { className: 'ah-timer', 'data-level': level, 'data-state': p.state },
    h(Icon, { name: p.state === 'paused' ? 'pause' : 'timer', size: 18 }),
    h('span', { role: 'timer', 'aria-label': (p.label || tr('Time remaining')) + ': ' + fmtTime(s) }, fmtTime(s)),
    p.state === 'paused' ? h('small', null, tr('Paused')) : level !== 'ok' ? h('small', null, level === 'low' ? 'left' : 'final minute') : null,
    h('span', { className: 'ah-sr', 'aria-live': 'polite' }, announce));
}

function QuestionNav(p) {
  var parts = p.parts || [{ label: null, questions: p.questions || [] }];
  return h('nav', { className: 'ah-qnav', 'aria-label': 'Questions' },
    h('div', { className: 'ah-qnav-parts' }, parts.map(function (part, pi) {
      return h('div', { key: pi, className: 'ah-qnav-part', role: 'group', 'aria-label': part.label || 'Questions' },
        part.label ? h('span', { className: 'ah-qnav-part-label' }, part.label) : null,
        part.questions.map(function (q) {
          var st = q.state || 'unanswered'; var cur = p.current === q.n;
          var sr = { answered: 'answered', unanswered: 'not answered', marked: 'marked for review', correct: 'correct', incorrect: 'incorrect', skipped: 'not answered' }[st] + (q.marked && st !== 'marked' ? ', marked for review' : '');
          return h('button', { key: q.n, type: 'button', className: 'ah-qcell', 'data-state': q.marked && st === 'answered' ? 'marked' : st, 'aria-current': cur ? 'true' : undefined, 'aria-label': tr('Question ') + q.n + ', ' + sr, onClick: function () { p.onSelect && p.onSelect(q.n); } }, q.n,
            st === 'correct' || st === 'incorrect' ? h('span', { className: 'ah-qmark', 'aria-hidden': true }, h(Icon, { name: st === 'correct' ? 'check' : 'x', size: 9, strokeWidth: 4 })) : null);
        }));
    })),
    p.legend !== false ? h('div', { className: 'ah-qnav-legend', 'aria-hidden': true }, p.review ? [
      h('span', { key: 'c' }, h('i', { style: { background: 'var(--success-50)', borderColor: 'var(--success-500)' } }), tr('Correct')), h('span', { key: 'x' }, h('i', { style: { background: 'var(--error-50)', borderColor: 'var(--error-500)' } }), tr('Incorrect')), h('span', { key: 'u' }, h('i', { style: { borderStyle: 'dashed' } }), tr('Unanswered'))
    ] : [h('span', { key: 'a' }, h('i', { 'data-s': 'answered' }), tr('Answered')), h('span', { key: 'u' }, h('i'), tr('Unanswered')), h('span', { key: 'm' }, h('i', { 'data-s': 'marked' }), tr('Marked for review')), h('span', { key: 'c' }, h('i', { 'data-s': 'current' }), tr('Current'))]) : null);
}

function AudioPlayer(p) {
  var state = p.state || 'ready'; var exam = p.mode === 'exam'; var dur = p.duration || 0; var cur = p.current || 0; var pct = dur ? cur / dur * 100 : 0;
  var playIcon = state === 'playing' ? 'pause' : state === 'ended' ? 'rotate-ccw' : 'play';
  var canPause = !exam || p.allowPause;
  var label = { loading: tr('Loading audio…'), ready: tr('Ready to play'), playing: exam ? tr('Playing — audio plays once') : tr('Playing'), paused: tr('Paused'), ended: exam ? tr('Recording finished') : tr('Finished'), error: tr('Audio couldn’t load') }[state];
  var playDisabled = state === 'loading' || state === 'error' || (exam && state === 'playing' && !canPause) || (exam && state === 'ended');
  return h('div', { className: 'ah-audio', 'data-state': state, role: 'group', 'aria-label': 'Audio player: ' + (p.title || '') },
    state === 'error' ? h('span', { className: 'ah-toast-icon', style: { width: 48, height: 48, borderRadius: '50%', background: 'var(--surface)', color: 'var(--error-600)' } }, h(Icon, { name: 'wifi-off', size: 22 }))
      : h('button', { type: 'button', className: 'ah-audio-play', disabled: playDisabled, 'aria-label': state === 'playing' ? tr('Pause') : state === 'ended' ? tr('Replay') : tr('Play'), onClick: p.onToggle },
        state === 'loading' ? h('span', { className: 'ah-spinner' }) : h(Icon, { name: playIcon, size: 22, style: playIcon === 'play' ? { marginLeft: 2 } : null })),
    h('div', { className: 'ah-audio-main' },
      h('div', { className: 'ah-audio-row' }, h('b', null, p.title), h('span', { role: 'status', 'aria-live': 'polite', style: { display: 'inline-flex', alignItems: 'center', gap: 8 } }, state === 'playing' ? h('span', { className: 'ah-audio-wave ah-anim', 'aria-hidden': true }, h('i'), h('i'), h('i'), h('i')) : null, state === 'error' ? h('span', { style: { color: 'var(--error-600)', fontWeight: 600 } }, label) : label)),
      h('div', { className: 'ah-audio-bar' }, h('i', { style: { width: pct + '%' } }),
        !exam && state !== 'loading' && state !== 'error' ? h('input', { type: 'range', min: 0, max: dur, value: cur, 'aria-label': tr('Seek'), 'aria-valuetext': fmtTime(cur) + ' of ' + fmtTime(dur), onChange: function (e) { p.onSeek && p.onSeek(+e.target.value); } }) : null,
        !exam && state !== 'loading' && state !== 'error' ? h('span', { className: 'ah-audio-knob', style: { left: pct + '%' } }) : null),
      h('div', { className: 'ah-audio-row ah-num' }, h('span', null, fmtTime(cur)), h('span', null, state === 'error' ? h('button', { type: 'button', className: 'ah-link', onClick: p.onRetry }, tr('Try again')) : fmtTime(dur)))),
    exam ? null : h('div', { className: 'ah-audio-tools' },
      h(IconButton, { icon: 'rotate-ccw', label: tr('Back 5 seconds'), disabled: state === 'loading' || state === 'error', onClick: p.onBack }),
      h(Dropdown, { align: 'end', trigger: function (t) { return h(Button, { variant: 'ghost', size: 'sm', onClick: t.toggle, 'aria-label': tr('Playback speed ') + (p.speed || 1) + 'x' }, (p.speed || 1) + '×'); }, items: [0.75, 1, 1.25].map(function (s) { return { label: s + '×', checked: (p.speed || 1) === s, onSelect: function () { p.onSpeed && p.onSpeed(s); } }; }) })));
}

function Recorder(p) {
  var state = p.state || 'ready'; var lv = useState([]);
  useEffect(function () { if (state !== 'recording') { lv[1]([]); return; } var t = setInterval(function () { lv[1](Array.from({ length: 24 }).map(function () { return 6 + Math.round(Math.random() * 28); })); }, 110); return function () { clearInterval(t); }; }, [state]);
  var levels = p.levels || (lv[0].length ? lv[0] : Array.from({ length: 24 }).map(function () { return 6; }));
  var title = { permission: tr('Microphone access needed'), denied: tr('Microphone is blocked'), ready: tr('Ready to record'), preparing: tr('Preparation time'), recording: tr('Recording'), paused: tr('Paused'), uploading: tr('Uploading your answer'), completed: tr('Answer saved'), failed: tr('Upload failed') }[state];
  var body;
  if (state === 'permission' || state === 'denied') {
    body = [h(Mascot, { key: 'm', state: state === 'denied' ? 'error' : 'speaking', size: 96 }),
      h('p', { key: 'p', className: 'ah-rec-msg' }, state === 'permission' ? tr('AIMHIGH needs your microphone to record Speaking answers. Audio is saved to your account only.') : tr('Your browser blocked the microphone. Allow access from the lock icon in the address bar, then try again.')),
      h('div', { key: 'a', className: 'ah-rec-actions' }, h(Button, { icon: 'mic', onClick: p.onRequest }, state === 'permission' ? tr('Allow microphone') : tr('Try again')), state === 'denied' ? h(Button, { variant: 'secondary', onClick: p.onHelp }, tr('How to allow')) : null)];
  } else if (state === 'preparing') {
    body = [h(ProgressRing, { key: 'r', size: 120, stroke: 8, value: p.prepSeconds || 0, max: p.prepTotal || 60, tone: 'yellow', label: tr('Preparation time'), valueText: fmtTime(p.prepSeconds) + ' left' }, h('span', { className: 'ah-num', style: { fontSize: 28 } }, fmtTime(p.prepSeconds))),
      h('p', { key: 'p', className: 'ah-rec-msg' }, tr('Make notes on the cue card. Recording starts automatically when preparation ends.')),
      h(Button, { key: 'b', variant: 'secondary', icon: 'mic', onClick: p.onStart }, tr('Start speaking now'))];
  } else if (state === 'uploading' || state === 'completed' || state === 'failed') {
    body = [state === 'uploading' ? h('span', { key: 's', className: 'ah-spinner', style: { width: 40, height: 40, borderWidth: 3, color: 'var(--blue-500)' } }) : h('span', { key: 'i', className: 'ah-toast-icon', style: Object.assign({ width: 56, height: 56, borderRadius: 18 }, state === 'failed' ? { background: 'var(--error-50)', color: 'var(--error-600)' } : { background: 'var(--success-50)', color: 'var(--success-600)' }) }, h(Icon, { name: state === 'failed' ? 'cloud-alert' : 'circle-check', size: 28 })),
      h('p', { key: 'p', className: 'ah-rec-msg' }, state === 'uploading' ? tr('Keep this tab open. Your recording is stored on this device until upload finishes.') : state === 'failed' ? tr('Your recording is still on this device. Check your connection and retry — nothing is lost.') : tr('Recording ') + fmtTime(p.seconds) + ' uploaded. Feedback will appear in your results when ready.'),
      state === 'failed' ? h('div', { key: 'a', className: 'ah-rec-actions' }, h(Button, { icon: 'refresh-cw', onClick: p.onRetry }, tr('Retry upload')), h(Button, { variant: 'secondary', icon: 'play', onClick: p.onPlay }, tr('Listen back'))) : state === 'completed' && p.onNext ? h(Button, { key: 'n', iconRight: 'arrow-right', onClick: p.onNext }, p.nextLabel || tr('Next question')) : null];
  } else {
    var rec = state === 'recording';
    body = [h('div', { key: 't', className: 'ah-rec-time ah-num' }, fmtTime(p.seconds || 0), p.limit ? h('small', null, ' / ' + fmtTime(p.limit)) : null),
      h('div', { key: 'l', className: 'ah-rec-level', 'aria-hidden': true }, levels.map(function (v, i) { return h('i', { key: i, style: { height: v } }); })),
      h('button', { key: 'b', type: 'button', className: 'ah-rec-btn', 'data-kind': rec ? 'stop' : 'record', 'aria-label': rec ? tr('Stop recording') : state === 'paused' ? tr('Resume recording') : tr('Start recording'), onClick: rec ? p.onStop : p.onStart }, h(Icon, { name: rec ? 'square-stop' : 'mic', size: 30 })),
      rec && p.allowPause ? h(Button, { key: 'pz', variant: 'ghost', size: 'sm', icon: 'pause', onClick: p.onPause }, tr('Pause')) : null,
      h('p', { key: 'm', className: 'ah-rec-msg' }, rec ? tr('Speak naturally. Stop when you finish your answer.') : state === 'paused' ? tr('Recording paused. Resume when you are ready.') : tr('Press the button and answer the question aloud.'))];
  }
  return h('section', { className: 'ah-rec', 'data-state': state, 'aria-label': tr('Speaking recorder') },
    h('span', { className: 'ah-rec-status', role: 'status', 'aria-live': 'polite' }, state === 'recording' ? h('span', { className: 'ah-rec-dot', 'aria-hidden': true }) : null, title), body);
}

function SelectionToolbar(p) {
  var allow = p.tools || ['highlight', 'note', 'lookup'];
  var defs = { highlight: [tr('Highlight'), null], note: [tr('Note'), 'sticky-note'], lookup: [tr('Look up'), 'languages'] };
  return h('div', { className: 'ah-seltool ah-on-dark', role: 'toolbar', 'aria-label': tr('Selected text tools'), style: p.style },
    allow.map(function (k) { return h('button', { key: k, type: 'button', onClick: function () { p.onAction && p.onAction(k); } }, k === 'highlight' ? h('span', { className: 'ah-sw', 'aria-hidden': true }) : h(Icon, { name: defs[k][1], size: 16 }), defs[k][0]); }));
}

function LookupPopover(p) {
  var e = p.entry || {}; var step = useControlled(p.step, p.defaultStep || 'lookup', p.onStepChange); var sel = useState(p.defaultSet || (p.sets && p.sets[0] && p.sets[0].id));
  var foot;
  if (step[0] === 'lookup') foot = h(Button, { icon: 'plus', block: true, onClick: function () { step[1]('choose'); } }, tr('Add to Vocabulary Set'));
  else if (step[0] === 'choose') foot = [h('p', { key: 'l', className: 'ah-overline' }, tr('Save to')),
    h('div', { key: 's', role: 'radiogroup', 'aria-label': tr('Vocabulary set'), style: { display: 'flex', flexDirection: 'column', gap: 6 } }, (p.sets || []).map(function (s) { return h('button', { key: s.id, type: 'button', role: 'radio', 'aria-checked': sel[0] === s.id, className: 'ah-setopt', onClick: function () { sel[1](s.id); } }, h(Icon, { name: 'layers', size: 16 }), s.name, h('small', { className: 'ah-num' }, s.count + tr(' words'))); }),
      h('button', { type: 'button', className: 'ah-setopt', onClick: p.onCreateSet }, h(Icon, { name: 'plus', size: 16 }), tr('Create new set'))),
    h('div', { key: 'b', style: { display: 'flex', gap: 8, marginTop: 4 } }, h(Button, { variant: 'secondary', size: 'sm', onClick: function () { step[1]('lookup'); } }, tr('Back')), h(Button, { size: 'sm', block: true, loading: p.saving, onClick: function () { p.onSave ? p.onSave(sel[0]) : step[1]('saved'); } }, tr('Save word')))];
  else { var set = (p.sets || []).find(function (s) { return s.id === sel[0]; }); foot = h('div', { className: 'ah-saved', role: 'status' }, h(Icon, { name: 'circle-check', size: 18 }), tr('Saved to '), set ? set.name : 'your set', h('button', { type: 'button', className: 'ah-link', style: { marginLeft: 'auto', fontSize: 13 }, onClick: p.onUndo }, tr('Undo'))); }
  return h('div', { className: 'ah-float ah-lookup', role: 'dialog', 'aria-label': 'Look up ' + e.word, style: Object.assign({ position: p.inline ? 'relative' : 'absolute' }, p.style) },
    h('div', { className: 'ah-lookup-head' }, h('div', { style: { flex: 1 } }, h('p', { className: 'ah-lookup-word' }, e.word), h('div', { className: 'ah-lookup-ipa' }, e.ipa, e.pos ? h(Badge, null, e.pos) : null)),
      h(IconButton, { icon: 'volume-2', label: tr('Play pronunciation'), size: 'sm', variant: 'secondary', onClick: p.onPlay })),
    h('div', { className: 'ah-lookup-body' }, h('p', { className: 'ah-lookup-mean' }, e.meaning), e.example ? h('p', { className: 'ah-lookup-ex' }, '“' + e.example + '”') : null),
    h('div', { className: 'ah-lookup-foot' }, foot));
}

function ModeCard(p) {
  var exam = p.mode === 'exam';
  var feats = exam ? [['timer', tr('Real timer'), 1], ['lock', tr('No hints or lookup'), 1], ['eye', tr('Focused interface'), 1], ['list-checks', tr('Review after submit'), 1]]
    : [['sticky-note', 'Notes', 1], ['highlighter', tr('Highlight'), 1], ['languages', tr('Vocabulary lookup'), 1], ['clock', tr('No time pressure'), 1]];
  return h('button', { type: 'button', role: 'radio', 'aria-checked': !!p.selected, className: 'ah-mode', 'data-mode': exam ? 'exam' : 'practice', onClick: p.onSelect },
    h('div', { className: 'ah-mode-head' }, h('span', { className: 'ah-mode-icon' }, h(Icon, { name: exam ? 'timer' : 'sparkles', size: 22 })),
      h('div', null, h('p', { className: 'ah-overline' }, exam ? tr('Exam-like conditions') : tr('Learn at your pace')), h('h3', { className: 'ah-mode-title' }, exam ? tr('Exam Simulation') : tr('Practice Mode'))), h('span', { className: 'ah-mode-radio', 'aria-hidden': true })),
    h('p', { className: 'ah-mode-sub' }, p.description || (exam ? tr('Practice under exam-like conditions. One sitting, timed, reviewed after you submit.') : tr('Learn at your own pace with notes, highlights and instant word lookup.'))),
    h('ul', { className: 'ah-mode-list' }, feats.map(function (f) { return h('li', { key: f[1] }, h(Icon, { name: f[0], size: 18 }), f[1]); })),
    p.meta ? h('p', { className: 'ah-hint', style: { margin: 0, position: 'relative' } }, p.meta) : null);
}

/* ---------------- Learning ---------------- */
function SkillCard(p) {
  var s = SKILL[p.skill] || SKILL.reading;
  return h('article', { className: 'ah-card ah-card-hover ah-skill', 'data-skill': p.skill },
    h('svg', { className: 'ah-skill-steps', width: 120, height: 96, viewBox: '0 0 120 96', 'aria-hidden': true }, h('path', { d: 'M24 96 V72 H52 V48 H80 V24 H108 V0 H120 V96 Z', fill: 'currentColor' })),
    h('span', { className: 'ah-skill-icon', style: { position: 'relative' } }, h(Icon, { name: s.icon, size: 24 })),
    h('h3', { className: 'ah-card-title', style: { fontSize: 20, lineHeight: '26px' } }, p.title || s.label),
    h('p', { className: 'ah-skill-desc' }, p.description),
    p.stats ? h('div', { className: 'ah-meta' }, p.stats.map(function (t, i) { return h('span', { key: i }, t); })) : null,
    p.progress != null ? h(Progress, { value: p.progress, tone: p.skill, size: 'sm', ariaLabel: s.label + ' progress' }) : null,
    h('div', { className: 'ah-skill-foot' }, h('span', null, p.cta || tr('Practice ') + s.label), h(Icon, { name: 'arrow-up-right', size: 18 })),
    h('a', { className: 'ah-card-link', href: p.href || '/practice/' + p.skill, 'aria-label': (p.cta || tr('Practice ') + s.label) }));
}

function Difficulty(p) {
  var lv = { easy: 1, medium: 2, hard: 3 }[p.level] || 1;
  return h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 6 } }, h('span', { className: 'ah-diff', 'aria-hidden': true }, [1, 2, 3].map(function (i) { return h('i', { key: i, 'data-on': i <= lv ? 'true' : undefined }); })), tr({ easy: 'Easy level', medium: 'Medium', hard: 'Hard' }[p.level || 'easy']));
}

function TestCard(p) {
  var st = p.status || 'not-started'; var cta = { 'not-started': tr('Start'), 'in-progress': tr('Continue'), completed: tr('Try again') }[st];
  return h('article', { className: 'ah-card ah-card-hover ah-test' },
    h('div', { className: 'ah-test-top' }, h(SkillBadge, { skill: p.skill }), p.type ? h(Badge, { tone: 'outline' }, p.type) : null, st !== 'not-started' ? h(StatusPill, { status: st }) : null),
    h('h3', { className: 'ah-card-title' }, p.title),
    h('div', { className: 'ah-meta' }, p.questions ? h('span', null, h(Icon, { name: 'list-checks', size: 15 }), p.questions + (p.unit || tr(' questions'))) : null, p.minutes ? h('span', null, h(Icon, { name: 'clock', size: 15 }), p.minutes + tr(' min')) : null, p.difficulty ? h(Difficulty, { level: p.difficulty }) : null),
    st === 'in-progress' && p.progress != null ? h(Progress, { value: p.progress, size: 'sm', ariaLabel: tr('Attempt progress') }) : null,
    h('div', { className: 'ah-test-foot' },
      h('span', { className: 'ah-test-result' }, p.result ? [p.resultLabel || tr('Best '), h('b', { key: 'b', className: 'ah-num' }, p.result)] : st === 'in-progress' ? (p.savedLabel || tr('Saved progress')) : p.topic || ''),
      h(Button, { size: 'sm', variant: st === 'completed' ? 'secondary' : 'primary', iconRight: st === 'in-progress' ? 'arrow-right' : undefined, onClick: p.onStart, 'aria-label': cta + ': ' + p.title }, cta)),
    p.href ? h('a', { className: 'ah-card-link', href: p.href, 'aria-label': tr('Open ') + p.title, tabIndex: -1 }) : null);
}

function VocabSetCard(p) {
  var menu = h(Dropdown, { align: 'end', trigger: function (t) { return h(IconButton, { icon: 'ellipsis', label: tr('More actions for ') + p.name, size: 'sm', onClick: t.toggle, 'aria-expanded': t.open }); },
    items: p.system ? [{ label: tr('Add to my sets'), icon: 'plus', onSelect: p.onCopy }] : [{ label: tr('Edit set'), icon: 'pencil', onSelect: p.onEdit }, { label: tr('Archive'), icon: 'archive', onSelect: p.onArchive }, { divider: true }, { label: tr('Delete'), icon: 'trash', danger: true, disabled: p.canDelete === false, onSelect: p.onDelete }] });
  var study = h(Button, { size: 'sm', variant: p.due ? 'primary' : 'secondary', onClick: p.onStudy, 'aria-label': (p.due ? tr('Review ') : 'Study ') + p.name }, p.due ? tr('Review ') + p.due : tr('Study'));
  var tags = p.tags && p.tags.length ? h('div', { className: 'ah-deck-tags' }, p.tags.map(function (t, i) { return h(Badge, { key: i, tone: i ? undefined : 'blue' }, t); })) : null;
  if (p.view === 'row') return h('div', { className: 'ah-card ah-deck-row', 'data-system': p.system ? 'true' : undefined, 'data-name': p.name },
    h('div', { style: { display: 'flex', gap: 12, alignItems: 'center', minWidth: 0 } }, h('span', { className: 'ah-skill-icon', style: { width: 36, height: 36, borderRadius: 10, background: 'var(--chick-100)', color: 'var(--navy-900)' } }, h(Icon, { name: 'layers', size: 18 })), h('div', { style: { minWidth: 0 } }, h('h3', { className: 'ah-card-title', style: { fontSize: 15 } }, p.name), p.system ? h('span', { className: 'ah-hint' }, tr('AIMHIGH set')) : null)),
    h('span', { className: 'ah-hint ah-num' }, p.words + tr(' words')), h('span', { className: 'ah-hint ah-num', style: p.due ? { color: 'var(--ink)', fontWeight: 600 } : null }, (p.due || 0) + tr(' due')),
    h(Progress, { value: p.mastered || 0, max: p.words || 1, size: 'sm', ariaLabel: 'Mastered' }), h('span', { className: 'ah-hint' }, p.lastStudied || tr('Not studied yet')),
    h('div', { className: 'ah-deck-actions' }, study, menu));
  return h('article', { className: 'ah-card ah-card-hover ah-deck', style: { marginTop: 5 }, 'data-system': p.system ? 'true' : undefined, 'data-name': p.name },
    h('div', { className: 'ah-deck-head' }, h('div', { style: { flex: 1, minWidth: 0 } }, p.system ? h('p', { className: 'ah-overline', style: { marginBottom: 4 } }, tr('AIMHIGH set')) : null, h('h3', { className: 'ah-card-title' }, p.name)), h('div', { className: 'ah-deck-actions' }, menu)),
    p.description ? h('p', { className: 'ah-skill-desc' }, p.description) : null, tags,
    h('div', { style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 } },
      h('span', { className: 'ah-deck-due' }, h('b', { className: 'ah-num' }, p.due || 0), tr('due today')), h('span', { className: 'ah-hint ah-num' }, p.words + tr(' words'))),
    h(Progress, { value: p.mastered || 0, max: p.words || 1, size: 'sm', ariaLabel: 'Mastered', label: null }),
    h('div', { className: 'ah-test-foot' }, h('span', { className: 'ah-test-result' }, p.lastStudied ? tr('Last studied ') + p.lastStudied : tr('Not studied yet')), h('div', { className: 'ah-deck-actions' }, study)));
}

function Flashcard(p) {
  var c = useControlled(p.flipped, false, p.onFlip); var e = p.card || {};
  var iv = p.intervals || {};
  useEffect(function () {
    if (p.keyboard === false) return;
    function k(ev) { if (ev.target && /INPUT|TEXTAREA/.test(ev.target.tagName)) return; if (ev.code === 'Space') { ev.preventDefault(); c[1](!c[0]); } if (c[0] && p.onRate) { var m = { Digit1: 'again', Digit2: 'hard', Digit3: 'good', Digit4: 'easy' }[ev.code]; if (m) p.onRate(m); } }
    document.addEventListener('keydown', k); return function () { document.removeEventListener('keydown', k); };
  }, [c[0]]);
  function hl(text, word) { if (!text || !word) return text; var i = text.toLowerCase().indexOf(word.toLowerCase()); if (i < 0) return text; return [text.slice(0, i), h('mark', { key: 'm' }, text.slice(i, i + word.length)), text.slice(i + word.length)]; }
  return h('div', { className: 'ah-fc' },
    p.total ? h('div', { className: 'ah-fc-top' }, h(IconButton, { icon: 'x', label: tr('End session'), onClick: p.onExit }), h(Progress, { value: p.index || 0, max: p.total, size: 'sm', ariaLabel: tr('Session progress') }), h('span', { className: 'ah-hint ah-num', style: { fontWeight: 600, color: 'var(--ink)' } }, (p.index || 0) + ' / ' + p.total)) : null,
    h('div', { className: 'ah-fc-scene' },
      h('button', { type: 'button', className: 'ah-fc-card ah-focusable', 'data-flipped': c[0] ? 'true' : 'false', onClick: function () { c[1](!c[0]); }, 'aria-label': c[0] ? tr('Show word') : tr('Show meaning of ') + e.word, 'aria-live': 'polite' },
        h('div', { className: 'ah-fc-face', 'aria-hidden': c[0] },
          e.tag ? h(Badge, { tone: 'yellow' }, e.tag) : null,
          h('p', { className: 'ah-fc-word' }, e.word), h('span', { className: 'ah-fc-ipa' }, e.ipa),
          h('span', { className: 'ah-fc-hint' }, h(Icon, { name: 'rotate-ccw', size: 14 }), tr('Tap or press Space to flip'))),
        h('div', { className: 'ah-fc-face ah-fc-back', 'aria-hidden': !c[0] },
          h('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } }, h('span', { style: { font: '800 20px/26px var(--ah-font-display)' } }, e.word), e.pos ? h(Badge, null, e.pos) : null),
          h('div', null, h('p', { className: 'ah-fc-label' }, tr('Meaning')), h('p', { className: 'ah-fc-meaning' }, e.meaning)),
          e.example ? h('div', null, h('p', { className: 'ah-fc-label' }, tr('Example')), h('p', { className: 'ah-fc-example' }, hl(e.example, e.word))) : null,
          e.collocations && e.collocations.length ? h('div', null, h('p', { className: 'ah-fc-label' }, tr('Collocations')), h('div', { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } }, e.collocations.map(function (x) { return h(Badge, { key: x, tone: 'blue' }, x); }))) : null)),
      h('div', { style: { position: 'absolute', top: 16, right: 16, zIndex: 2 } }, h(IconButton, { icon: 'volume-2', label: tr('Play pronunciation'), variant: 'secondary', onClick: function (ev) { ev.stopPropagation(); p.onPlay && p.onPlay(); } }))),
    h('div', { className: 'ah-rate', role: 'group', 'aria-label': tr('How well did you remember?') }, [['again', tr('Again'), '1'], ['hard', tr('Hard'), '2'], ['good', tr('Good'), '3'], ['easy', tr('Easy'), '4']].map(function (r) {
      return h('button', { key: r[0], type: 'button', 'data-r': r[0], disabled: !c[0], onClick: function () { p.onRate && p.onRate(r[0]); }, 'aria-label': r[1] + (iv[r[0]] ? ', next review in ' + iv[r[0]] : '') }, r[1], iv[r[0]] ? h('small', { className: 'ah-num' }, iv[r[0]]) : null, h('kbd', { 'aria-hidden': true }, r[2]));
    })));
}

function StreakCard(p) {
  var days = p.week || []; var lbl = useLang().lang === 'en' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  return h('section', { className: 'ah-card ah-streak', 'aria-label': tr('Study streak') },
    h('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
      h('span', { className: 'ah-streak-flame ah-anim', 'aria-hidden': true }, h('svg', { width: 40, height: 48, viewBox: '0 0 40 48' }, h('path', { d: 'M21 2 C27 12 36 18 36 30 C36 40 29 46 20 46 C11 46 4 40 4 31 C4 24 8 19 12 16 C12 24 16 27 20 27 C20 17 16 10 21 2 Z', fill: '#F08A24' }), h('path', { d: 'M20 24 C24 30 28 33 28 38 C28 42 24 45 20 45 C16 45 12 42 12 38 C12 33 17 30 20 24 Z', fill: 'var(--chick-400)' }), h('path', { d: 'M20 34 l0 -8 M17 29 l3 -3 l3 3', stroke: 'var(--navy-900)', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }))),
      h('div', { className: 'ah-streak-num' }, h('b', { className: 'ah-num' }, p.current || 0), h('span', null, tr('day'), (p.current === 1 ? '' : ''), h('br'), tr('streak')))),
    h('div', { className: 'ah-streak-best' }, tr('Longest'), h('b', { className: 'ah-num' }, (p.longest || 0) + ' ' + tr('days'))),
    h('p', { className: 'ah-streak-msg' }, p.message || (p.current ? tr('You showed up {n} days in a row.', { n: p.current }) : tr('Complete today’s goal to start a streak.'))),
    days.length ? h('ol', { className: 'ah-week', style: { listStyle: 'none', padding: 0, margin: '8px 0 0' } }, days.map(function (d, i) {
      return h('li', { key: i, className: 'ah-day', 'data-done': d.done ? 'true' : undefined, 'data-today': d.today ? 'true' : undefined }, h('span', null, d.label || lbl[i]), h('i', { 'aria-hidden': true }, d.done ? h(Icon, { name: 'check', size: 16, strokeWidth: 3 }) : null), h('span', { className: 'ah-sr' }, d.done ? 'studied' : d.today ? 'today, not yet' : 'no study'));
    })) : null);
}

function Heatmap(p) {
  var data = p.data || []; var cell = p.cellSize || 12; var tip = useState(null); var wrap = useRef(null);
  var byDate = {}; data.forEach(function (d) { byDate[d.date] = d; });
  var end = p.endDate ? new Date(p.endDate + 'T00:00:00') : new Date(); end.setHours(0, 0, 0, 0);
  var days = p.days || 365; var start = new Date(end); start.setDate(start.getDate() - days + 1);
  var lead = (start.getDay() + 6) % 7; // Monday-first rows
  var counts = data.map(function (d) { return d.count || 0; }).filter(Boolean).sort(function (a, b) { return a - b; });
  function q(f) { return counts.length ? counts[Math.min(counts.length - 1, Math.floor(f * counts.length))] : 0; }
  var th = p.thresholds || [q(.25), q(.5), q(.75)];
  function level(c) { if (!c) return 0; if (c <= th[0]) return 1; if (c <= th[1]) return 2; if (c <= th[2]) return 3; return 4; }
  var cells = []; for (var i = 0; i < lead; i++) cells.push(null);
  for (var t = new Date(start); t <= end; t.setDate(t.getDate() + 1)) { var iso = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate()); cells.push({ date: iso, d: new Date(t) }); }
  var cols = Math.ceil(cells.length / 7); var months = []; var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (var c2 = 0; c2 < cols; c2++) { var first = cells.slice(c2 * 7, c2 * 7 + 7).find(Boolean); var mm = first ? first.d.getMonth() : -1; var prev = c2 > 0 ? (cells.slice((c2 - 1) * 7, c2 * 7).find(Boolean) || { d: new Date(0) }).d.getMonth() : -2; months.push(mm !== prev ? MN[mm] : ''); }
  var total = data.reduce(function (s, d) { return s + (d.count || 0); }, 0); var active = data.filter(function (d) { return d.count; }).length;
  function fmt(d) { return MN[d.getMonth()] + ' ' + d.getDate(); }
  return h('div', { className: 'ah-heat', style: { '--cell': cell + 'px' } },
    p.summary !== false ? h('div', { className: 'ah-heat-summary' }, h('span', null, h('b', { className: 'ah-num' }, active), 'active days'), h('span', null, h('b', { className: 'ah-num' }, total.toLocaleString()), p.unit || 'activities')) : null,
    h('div', { className: 'ah-heat-scroll', ref: wrap },
      h('div', { className: 'ah-heat-months', 'aria-hidden': true, style: { gridTemplateColumns: 'repeat(' + cols + ', ' + cell + 'px)' } }, months.map(function (m, i) { return h('span', { key: i, style: { overflow: 'visible', whiteSpace: 'nowrap' } }, m); })),
      h('div', { className: 'ah-heat-grid', role: 'grid', 'aria-label': p.label || tr('Activity over the last ') + days + ' days' }, cells.map(function (ce, i) {
        if (!ce) return h('span', { key: i, className: 'ah-heat-cell', 'data-empty': 'true', 'aria-hidden': true });
        var rec = byDate[ce.date] || { count: 0 }; var l = level(rec.count);
        var text = fmt(ce.d) + ': ' + (rec.detail || (rec.count ? rec.count + ' ' + (p.unit || 'activities') : tr('No activity')));
        return h('button', { key: i, type: 'button', className: 'ah-heat-cell', 'data-l': l, 'aria-label': text, tabIndex: i === cells.length - 1 ? 0 : -1,
          onMouseEnter: function (ev) { var r = ev.currentTarget.getBoundingClientRect(), w = wrap.current.getBoundingClientRect(); tip[1]({ x: r.left - w.left + r.width / 2 + wrap.current.scrollLeft, y: r.top - w.top, t: fmt(ce.d), d: rec.detail || (rec.count ? rec.count + ' ' + (p.unit || 'activities') : tr('No activity')) }); },
          onFocus: function (ev) { var r = ev.currentTarget.getBoundingClientRect(), w = wrap.current.getBoundingClientRect(); tip[1]({ x: r.left - w.left + r.width / 2 + wrap.current.scrollLeft, y: r.top - w.top, t: fmt(ce.d), d: rec.detail || (rec.count ? rec.count + ' ' + (p.unit || 'activities') : tr('No activity')) }); },
          onMouseLeave: function () { tip[1](null); }, onBlur: function () { tip[1](null); },
          onKeyDown: function (ev) { var d = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1 }[ev.key]; if (!d) return; ev.preventDefault(); var all = ev.currentTarget.parentNode.children; var n = all[i + d]; if (n && n.tagName === 'BUTTON') { ev.currentTarget.tabIndex = -1; n.tabIndex = 0; n.focus(); } } });
      })),
      tip[0] ? h('div', { className: 'ah-heat-tip', style: { left: tip[0].x, top: tip[0].y + 22 }, role: 'tooltip' }, h('b', null, tip[0].t), tip[0].d) : null),
    h('div', { className: 'ah-heat-legend', 'aria-hidden': true }, tr('Less'), [0, 1, 2, 3, 4].map(function (l) { return h('span', { key: l, className: 'ah-heat-cell', 'data-l': l }); }), tr('More')));
}

function StatTile(p) {
  return h('div', { className: 'ah-card ah-stat', 'data-accent': p.accent ? 'true' : undefined },
    h('span', { className: 'ah-stat-label' }, p.icon ? h(Icon, { name: p.icon, size: 16 }) : null, p.label),
    h('span', { className: 'ah-stat-value' }, p.value),
    p.delta ? h('span', { className: 'ah-stat-delta', 'data-dir': p.deltaDir }, h(Icon, { name: p.deltaDir === 'down' ? 'chevron-down' : 'arrow-up-right', size: 14 }), p.delta) : p.hint ? h('span', { className: 'ah-hint' }, p.hint) : null);
}

function GoalCard(p) {
  var tasks = p.tasks || []; var done = tasks.filter(function (t) { return t.done; }).length; var all = done === tasks.length && tasks.length;
  return h('section', { className: 'ah-card ah-goal', 'aria-labelledby': 'goal-title' },
    h('div', null, h('p', { className: 'ah-overline', style: { color: 'var(--navy-900)', display: 'flex', alignItems: 'center', gap: 6 } }, h(StarMark, { size: 14, color: 'var(--navy-900)' }), tr('Today’s goal')),
      h('h2', { className: 'ah-goal-title', id: 'goal-title' }, all ? tr('Goal complete. Nice work.') : p.title || tr('Two small steps today'))),
    h('ul', { className: 'ah-goal-list' }, tasks.map(function (t, i) {
      return h('li', { key: i, className: 'ah-goal-item', 'data-done': t.done ? 'true' : undefined }, h('span', { className: 'ah-goal-tick', 'aria-hidden': true }, t.done ? h(Icon, { name: 'check', size: 14, strokeWidth: 3 }) : null),
        h('span', null, t.label, h('span', { className: 'ah-sr' }, t.done ? ' — done' : ' — to do')), !t.done && t.href ? h('a', { className: 'ah-link', href: t.href }, t.cta || tr('Start')) : null);
    })),
    h('div', { className: 'ah-goal-side' }, h(ProgressRing, { value: done, max: tasks.length || 1, size: 104, stroke: 10, tone: 'yellow', label: tr('Today’s goal'), valueText: done + ' / ' + tasks.length + tr(' completed') }, h('span', { className: 'ah-num' }, done, h('span', { style: { color: 'var(--ink-secondary)', fontSize: 14 } }, ' / ' + tasks.length))), h(Mascot, { state: all ? 'achievement' : p.mascot || 'default', size: 72 })),
    h('div', { className: 'ah-goal-foot' }, all ? h(Button, { variant: 'secondary', href: p.nextHref, iconRight: 'arrow-right' }, tr('Keep going')) : h(Button, { size: 'lg', variant: 'navy', iconRight: 'arrow-right', onClick: p.onContinue, href: p.continueHref }, tr('Continue Learning')), h('span', { className: 'ah-hint ah-num' }, done + ' / ' + tasks.length + tr(' completed'))));
}

function ResultCard(p) {
  var total = p.total || 40; var correct = p.correct || 0, incorrect = p.incorrect || 0, un = p.unanswered || 0; var good = correct / total >= (p.goodAt || .7);
  return h('section', { className: 'ah-card ah-result', 'aria-label': tr('Result summary') },
    h('div', { className: 'ah-result-score' }, h('p', { className: 'ah-overline' }, p.skillLabel || 'Reading', ' · ', p.modeLabel || tr('Exam Simulation')),
      h('div', { className: 'ah-result-big' }, h('b', null, correct, h('span', { style: { fontSize: 28, color: 'var(--ink-secondary)' } }, '/' + total)),
        p.band != null ? h('span', { className: 'ah-result-band' }, h('small', null, tr('Estimated Band')), h('b', { className: 'ah-num' }, p.band)) : null),
      h('div', { className: 'ah-stackbar', role: 'img', 'aria-label': correct + ' correct, ' + incorrect + ' incorrect, ' + un + ' unanswered' }, h('i', { style: { flex: correct, background: 'var(--success-500)' } }), h('i', { style: { flex: incorrect, background: 'var(--error-500)' } }), h('i', { style: { flex: un, background: 'var(--border-strong)' } })),
      h('p', { className: 'ah-result-msg' }, h(Mascot, { state: good ? 'achievement' : 'default', size: 56, animate: true }), h('span', null, p.message || (good ? tr('Strong work — your accuracy is above your recent average.') : tr('Every review moves you up. Let’s look at what to practise next.')))),
      p.band != null ? h('p', { className: 'ah-fb-note' }, h(Icon, { name: 'info', size: 14 }), tr('Estimated from the raw score using a published conversion table. Not an official IELTS score.')) : null),
    h('div', { className: 'ah-result-stats' }, [['correct', tr('Correct'), 'circle-check', correct], ['incorrect', tr('Incorrect'), 'circle-x', incorrect], ['unanswered', tr('Unanswered'), 'circle-question-mark', un], ['time', tr('Time'), 'clock', p.time]].map(function (s) {
      return h('div', { key: s[0], className: 'ah-result-stat', 'data-k': s[0] }, h('span', null, h(Icon, { name: s[2], size: 16 }), s[1]), h('b', null, s[3]));
    })),
    h('div', { className: 'ah-result-actions' }, h(Button, { icon: 'list-checks', onClick: p.onReview }, tr('Review Mistakes')), h(Button, { variant: 'secondary', icon: 'target', onClick: p.onWeak }, tr('Practice Weak Areas')), h(Button, { variant: 'ghost', icon: 'rotate-ccw', onClick: p.onRetry }, tr('Try Again'))));
}

function FeedbackPanel(p) {
  if (p.state === 'processing') return h('div', { className: 'ah-processing', role: 'status', 'aria-live': 'polite' }, h(Mascot, { state: p.skill === 'speaking' ? 'listening' : 'reading', size: 88 }),
    h('div', null, h('h4', null, p.skill === 'speaking' ? tr('Aimi is listening carefully') : tr('Aimi is reviewing your writing'), h('span', { className: 'ah-dots ah-anim', 'aria-hidden': true }, h('i'), h('i'), h('i'))), h('p', null, tr('Your submission is saved. Feedback usually takes a minute or two — we’ll notify you when it’s ready, so you can leave this page.'))));
  if (p.state === 'failed') return h('div', { className: 'ah-processing', role: 'alert', style: { background: 'var(--surface)' } }, h(Mascot, { state: 'error', size: 88 }),
    h('div', { style: { flex: 1 } }, h('h4', null, tr('Feedback isn’t available yet')), h('p', null, tr('Your ') + (p.skill || 'writing') + tr(' is saved safely. AI feedback failed to generate — you can retry now or later from History.')), h('div', { style: { display: 'flex', gap: 12, marginTop: 12 } }, h(Button, { size: 'sm', icon: 'refresh-cw', onClick: p.onRetry }, tr('Retry feedback')), h(Button, { size: 'sm', variant: 'ghost', onClick: p.onView }, tr('View my submission')))));
  return h('section', { className: 'ah-fb', 'aria-label': 'AI-assisted feedback' },
    h('div', { className: 'ah-fb-head' }, h('div', { className: 'ah-fb-band' }, h('small', null, tr('Estimated Band')), h('b', { className: 'ah-num' }, p.band)),
      h('div', { style: { flex: 1 } }, h('p', { style: { margin: 0, font: '600 16px/24px var(--ah-font-text)' } }, p.summary), h('p', { className: 'ah-fb-note' }, h(Icon, { name: 'info', size: 14 }), tr('AI-assisted feedback. An estimate to guide practice — not an official IELTS score.'))),
      p.onAsk ? h(Button, { variant: 'secondary', size: 'sm', icon: 'sparkles', onClick: p.onAsk }, tr('Ask Aimi')) : null),
    (p.criteria || []).map(function (c, i) {
      return h('details', { key: c.name, className: 'ah-crit', open: i === 0 || undefined },
        h('summary', null, h('span', { className: 'ah-crit-name' }, c.name), h('span', { className: 'ah-crit-band', 'aria-label': 'Estimated band ' + c.band }, c.band), h(Icon, { name: 'chevron-down', size: 20, className: 'ah-chev' })),
        h('div', { className: 'ah-crit-body' }, c.comment ? h('p', null, c.comment) : null,
          h('div', { className: 'ah-crit-col', 'data-k': 'good' }, h('h5', null, h(Icon, { name: 'circle-check', size: 14 }), tr('Strengths')), h('ul', null, (c.strengths || []).map(function (s, j) { return h('li', { key: j }, s); }))),
          h('div', { className: 'ah-crit-col', 'data-k': 'improve' }, h('h5', null, h(Icon, { name: 'arrow-up-right', size: 14 }), tr('Areas to improve')), h('ul', null, (c.improve || []).map(function (s, j) { return h('li', { key: j }, s); })))));
    }));
}

function AskAimi(p) {
  var v = useState(''); var msgs = p.messages || [];
  return h('div', { className: 'ah-ask' },
    p.context ? h('div', { className: 'ah-ask-ctx' }, h(Icon, { name: 'target', size: 18 }), h('div', null, h('small', null, tr('You’re asking about')), h('b', null, p.context.label), p.context.detail ? h('div', { className: 'ah-hint' }, p.context.detail) : null)) : null,
    h('div', { className: 'ah-ask-log', 'aria-live': 'polite' },
      !msgs.length ? h('div', { style: { display: 'flex', gap: 12, alignItems: 'center' } }, h(Mascot, { state: 'ai', size: 64 }), h('p', { className: 'ah-hint', style: { margin: 0, fontSize: 14 } }, tr('I can explain answers, vocabulary and feedback on this page. Pick a question or type your own.'))) : null,
      msgs.map(function (m, i) { return m.from === 'me' ? h('div', { key: i, className: 'ah-msg-me' }, m.text) : h('div', { key: i, className: 'ah-msg-aimi' }, h(Mascot, { state: 'ai', size: 32 }), h('div', null, (m.paragraphs || [m.text]).map(function (t, j) { return h('p', { key: j }, t); }))); }),
      p.state === 'thinking' ? h('div', { className: 'ah-msg-aimi', role: 'status' }, h(Mascot, { state: 'ai', size: 32 }), h('div', { className: 'ah-hint' }, tr('Aimi is thinking'), h('span', { className: 'ah-dots ah-anim', 'aria-hidden': true }, h('i'), h('i'), h('i')))) : null,
      p.state === 'error' ? h(Toast, { tone: 'error', title: tr('Aimi couldn’t answer right now'), description: tr('Your question is kept. Try again in a moment.'), actions: [{ label: tr('Retry'), onClick: p.onRetry }] }) : null),
    h('div', { className: 'ah-ask-quick', role: 'group', 'aria-label': tr('Suggested questions') }, (p.quickActions || []).map(function (q) { return h('button', { key: q, type: 'button', className: 'ah-qa', onClick: function () { p.onSend && p.onSend(q); } }, h(Icon, { name: 'sparkles', size: 14 }), q); })),
    h('form', { className: 'ah-ask-compose', style: { marginTop: 12 }, onSubmit: function (e) { e.preventDefault(); if (v[0].trim() && p.onSend) { p.onSend(v[0]); v[1](''); } } },
      h(Input, { 'aria-label': tr('Ask Aimi a question'), placeholder: tr('Ask about this question…'), value: v[0], onChange: function (e) { v[1](e.target.value); }, style: { flex: 1 } }),
      h(IconButton, { icon: 'send', label: tr('Send'), variant: 'primary', type: 'submit', style: { width: 44, height: 44 } })),
    h('p', { className: 'ah-ask-note' }, tr('Aimi is an AI learning assistant, not an IELTS examiner. Check important details.')));
}

/* ---------------- Content ---------------- */
var CAT_TONE = { 'IELTS Skills': 'blue-50', Vocabulary: 'chick-100', Grammar: 'skill-listening-soft', 'Study Strategy': 'skill-writing-soft', 'Exam Tips': 'navy-100', News: 'warm-50' };
var CAT_KEY = { 'Kỹ năng IELTS': 'IELTS Skills', 'Từ vựng': 'Vocabulary', 'Ngữ pháp': 'Grammar', 'Cách học': 'Study Strategy', 'Cách học & Mẹo thi': 'Study Strategy', 'Mẹo thi': 'Exam Tips', 'Tin tức': 'News', 'Tin tức IELTS': 'News', 'IELTS news': 'News' };
function catKey(c) { return CAT_KEY[c] || c; }
/* CoverArt — AIMHIGH's drawn article cover: a category tint, a category illustration on the right and an optional two-line label on the left. */
var ART_OF = { 'IELTS Skills': 'skills', Vocabulary: 'cards', Grammar: 'bubble', 'Study Strategy': 'calendar', 'Exam Tips': 'bulb', News: 'news' };
function CoverArt(p) {
  var k = catKey(p.category); var bg = 'var(--' + (CAT_TONE[k] || 'surface-sunken') + ')';
  var N = 'var(--navy-900)', Y = 'var(--chick-400)', Y6 = 'var(--chick-600)', W = 'var(--surface)', B = 'var(--blue-600)', L = 'var(--blue-100)';
  var st = { stroke: N, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' };
  var art; var A2 = p.art || ART_OF[k];
  if (A2 === 'headphones') art = [
    h('path', Object.assign({ key: 1, d: 'M206 100 Q206 40 252 40 Q298 40 298 100', fill: 'none' }, st, { strokeWidth: 6 })),
    h('rect', Object.assign({ key: 2, x: 192, y: 88, width: 28, height: 46, rx: 11, fill: B }, st)), h('rect', Object.assign({ key: 3, x: 284, y: 88, width: 28, height: 46, rx: 11, fill: B }, st)),
    h('path', { key: 4, d: 'M234 104 V118 M246 94 V128 M258 100 V122 M270 106 V116', stroke: Y6, strokeWidth: 5, strokeLinecap: 'round' })];
  else if (A2 === 'mic') art = [
    h('circle', { key: 0, cx: 252, cy: 84, r: 46, fill: Y, opacity: .35 }),
    h('rect', Object.assign({ key: 1, x: 234, y: 38, width: 36, height: 64, rx: 18, fill: W }, st)), h('path', { key: 2, d: 'M244 58 H260 M244 70 H260 M244 82 H260', stroke: L, strokeWidth: 4, strokeLinecap: 'round' }),
    h('path', Object.assign({ key: 3, d: 'M220 84 Q220 120 252 120 Q284 120 284 84 M252 120 V138 M234 140 H270', fill: 'none' }, st))];
  else if (A2 === 'pen') art = h('g', { transform: 'translate(-12 0)' }, [
    h('rect', Object.assign({ key: 1, x: 198, y: 40, width: 86, height: 104, rx: 10, fill: W }, st)), h('path', { key: 2, d: 'M212 62 H268 M212 76 H262 M212 90 H268 M212 104 H246', stroke: L, strokeWidth: 4, strokeLinecap: 'round' }),
    h('g', { key: 3, transform: 'rotate(32 286 96)' }, h('rect', Object.assign({ x: 277, y: 44, width: 18, height: 74, rx: 3, fill: Y }, st)), h('path', Object.assign({ d: 'M277 118 L286 138 L295 118 Z', fill: W }, st)), h('path', { d: 'M283 131 L286 138 L289 131 Z', fill: N }))]);
  else if (A2 === 'chart') art = [
    h('rect', Object.assign({ key: 1, x: 190, y: 40, width: 120, height: 100, rx: 12, fill: W }, st)), h('path', Object.assign({ key: 2, d: 'M206 56 V124 H296', fill: 'none' }, st)),
    h('path', { key: 3, d: 'M212 114 L234 96 L254 104 L276 74 L292 66', fill: 'none', stroke: B, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    h('circle', { key: 4, cx: 234, cy: 96, r: 5, fill: Y, stroke: N, strokeWidth: 2 }), h('circle', { key: 5, cx: 276, cy: 74, r: 5, fill: Y, stroke: N, strokeWidth: 2 })];
  else if (A2 === 'clock') art = [
    h('rect', { key: 0, x: 243, y: 28, width: 18, height: 12, rx: 4, fill: N }),
    h('circle', Object.assign({ key: 1, cx: 252, cy: 92, r: 50, fill: W }, st)), h('path', { key: 2, d: 'M252 50 V58 M252 126 V134 M210 92 H218 M286 92 H294', stroke: L, strokeWidth: 4, strokeLinecap: 'round' }),
    h('path', Object.assign({ key: 3, d: 'M252 92 V64 M252 92 L274 104', fill: 'none' }, st, { strokeWidth: 4 })), h('circle', { key: 4, cx: 252, cy: 92, r: 6, fill: Y, stroke: N, strokeWidth: 2 })];
  else if (A2 === 'trophy') art = [
    h('path', Object.assign({ key: 1, d: 'M226 56 Q206 56 208 74 Q210 90 228 90 M278 56 Q298 56 296 74 Q294 90 276 90', fill: 'none' }, st)),
    h('path', Object.assign({ key: 2, d: 'M224 44 H280 V78 Q280 106 252 106 Q224 106 224 78 Z', fill: Y }, st)), h('path', { key: 3, d: STAR_D, transform: 'translate(252 72) scale(11)', fill: W }),
    h('path', Object.assign({ key: 4, d: 'M252 106 V122', fill: 'none' }, st)), h('rect', Object.assign({ key: 5, x: 230, y: 122, width: 44, height: 16, rx: 4, fill: N }, st))];
  else if (A2 === 'book') art = [
    h('path', Object.assign({ key: 1, d: 'M196 58 Q226 46 252 58 V136 Q226 124 196 136 Z', fill: W }, st)), h('path', Object.assign({ key: 2, d: 'M252 58 Q278 46 306 58 V136 Q278 124 252 136 Z', fill: W }, st)),
    h('path', { key: 3, d: 'M206 76 H240 M206 90 H236 M206 104 H240 M262 76 H296 M262 90 H292 M262 104 H290', stroke: L, strokeWidth: 4, strokeLinecap: 'round' }),
    h('path', { key: 4, d: 'M226 74 H240', stroke: Y6, strokeWidth: 9, strokeLinecap: 'round', opacity: .55 })];
  else if (A2 === 'skills') art = [
    h('path', Object.assign({ key: 1, d: 'M196 70 Q226 58 252 70 V140 Q226 128 196 140 Z', fill: W }, st)), h('path', Object.assign({ key: 2, d: 'M252 70 Q278 58 306 70 V140 Q278 128 252 140 Z', fill: W }, st)),
    h('path', { key: 3, d: 'M206 86 H240 M206 98 H236 M206 110 H240 M262 86 H296 M262 98 H292 M262 110 H290', stroke: L, strokeWidth: 4, strokeLinecap: 'round' }),
    h('path', Object.assign({ key: 4, d: 'M214 54 Q252 14 290 54', fill: 'none' }, st, { strokeWidth: 5 })), h('rect', Object.assign({ key: 5, x: 204, y: 46, width: 16, height: 26, rx: 6, fill: B }, st)), h('rect', Object.assign({ key: 6, x: 284, y: 46, width: 16, height: 26, rx: 6, fill: B }, st))];
  else if (A2 === 'cards') art = [
    h('rect', Object.assign({ key: 1, x: 214, y: 46, width: 82, height: 100, rx: 12, fill: W, transform: 'rotate(10 255 96)' }, st)),
    h('rect', Object.assign({ key: 2, x: 196, y: 40, width: 82, height: 100, rx: 12, fill: W, transform: 'rotate(-6 237 90)' }, st)),
    h('text', { key: 3, x: 237, y: 100, textAnchor: 'middle', transform: 'rotate(-6 237 90)', style: { font: '900 34px Nunito, system-ui, sans-serif' }, fill: N }, 'Aa'),
    h('path', { key: 4, d: 'M216 118 H258', transform: 'rotate(-6 237 90)', stroke: Y6, strokeWidth: 5, strokeLinecap: 'round' })];
  else if (A2 === 'bubble') art = [
    h('rect', Object.assign({ key: 1, x: 190, y: 50, width: 118, height: 74, rx: 16, fill: W }, st)), h('path', Object.assign({ key: 2, d: 'M214 124 L206 142 L232 124', fill: W }, st)),
    h('rect', { key: 3, x: 204, y: 66, width: 30, height: 14, rx: 7, fill: B }), h('rect', { key: 4, x: 240, y: 66, width: 22, height: 14, rx: 7, fill: Y }), h('rect', { key: 5, x: 268, y: 66, width: 26, height: 14, rx: 7, fill: L }),
    h('rect', { key: 6, x: 204, y: 90, width: 46, height: 14, rx: 7, fill: L }), h('rect', { key: 7, x: 256, y: 90, width: 38, height: 14, rx: 7, fill: B })];
  else if (A2 === 'calendar') art = [
    h('rect', Object.assign({ key: 1, x: 198, y: 44, width: 104, height: 98, rx: 14, fill: W }, st)), h('path', { key: 2, d: 'M198 66 H302', stroke: N, strokeWidth: 3 }), h('path', { key: 3, d: 'M222 36 V52 M278 36 V52', stroke: N, strokeWidth: 4, strokeLinecap: 'round' }),
    [0, 1, 2, 3, 4, 5].map(function (i) { var x = 214 + (i % 3) * 28, y = 82 + Math.floor(i / 3) * 28; return i < 4 ? h('path', { key: 'c' + i, d: 'M' + (x - 6) + ' ' + y + ' l5 5 l9 -10', fill: 'none', stroke: 'var(--success-600)', strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' }) : h('circle', { key: 'c' + i, cx: x, cy: y, r: 6, fill: 'none', stroke: L, strokeWidth: 3 }); })];
  else if (A2 === 'bulb') art = [
    h('circle', { key: 0, cx: 252, cy: 80, r: 44, fill: Y, opacity: .35 }),
    h('path', Object.assign({ key: 1, d: 'M252 42 C230 42 216 58 216 78 C216 92 224 100 232 108 C236 112 238 118 238 124 H266 C266 118 268 112 272 108 C280 100 288 92 288 78 C288 58 274 42 252 42 Z', fill: W }, st)),
    h('path', Object.assign({ key: 2, d: 'M240 134 H264 M244 144 H260', fill: 'none' }, st)), h('path', { key: 3, d: STAR_D, transform: 'translate(252 80) scale(15)', fill: Y, stroke: Y6, strokeWidth: .1, strokeLinejoin: 'round' })];
  else if (A2 === 'news') art = [
    h('rect', Object.assign({ key: 1, x: 196, y: 44, width: 108, height: 96, rx: 10, fill: W }, st)), h('rect', { key: 2, x: 208, y: 56, width: 84, height: 14, rx: 4, fill: N }),
    h('rect', { key: 3, x: 208, y: 78, width: 36, height: 30, rx: 5, fill: Y }), h('path', { key: 4, d: 'M252 82 H292 M252 94 H292 M252 106 H284 M208 120 H292 M208 130 H272', stroke: L, strokeWidth: 4, strokeLinecap: 'round' })];
  else art = [h('path', { key: 1, d: 'M150 180 V144 H190 V108 H230 V72 H270 V36 H320 V180 Z', fill: W, opacity: .7 }),
    h('path', { key: 2, d: 'M40 150 L120 110 L170 124 L250 60', fill: 'none', stroke: N, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    h('circle', { key: 3, cx: 120, cy: 110, r: 7, fill: W, stroke: N, strokeWidth: 3 }), h('circle', { key: 4, cx: 170, cy: 124, r: 7, fill: W, stroke: N, strokeWidth: 3 }),
    h('path', { key: 5, d: STAR_D, transform: 'translate(262 48) scale(18)', fill: Y, stroke: Y6, strokeWidth: .08, strokeLinejoin: 'round' })];
  var lines = p.label ? String(p.label).split('\n').slice(0, 3) : null;
  var fs = lines ? (Math.max.apply(null, lines.map(function (l) { return l.length; })) > 15 ? 15 : Math.max.apply(null, lines.map(function (l) { return l.length; })) > 11 ? 17 : 20) : 20;
  return h('svg', { viewBox: '0 0 320 180', preserveAspectRatio: p.fit === 'meet' ? 'xMaxYMin meet' : p.fit === 'right' ? 'xMaxYMid slice' : 'xMidYMid slice', width: '100%', height: '100%', 'aria-hidden': true, focusable: 'false', style: { display: 'block', background: bg } },
    k in CAT_TONE || lines ? h('path', { d: 'M0 180 V150 H60 V132 H120 V114 H180 V180 Z', fill: W, opacity: .55 }) : null,
    art,
    lines ? h('g', null,
      h('g', { transform: 'translate(18 20)' }, h('rect', { width: 62, height: 16, rx: 8, fill: N }), h('path', { d: STAR_D, transform: 'translate(10 8) scale(4.6)', fill: Y }), h('text', { x: 18, y: 11.5, fill: '#fff', style: { font: '900 8.5px Nunito, system-ui, sans-serif', letterSpacing: '.06em' } }, 'AIMHIGH')),
      lines.map(function (l, i) { return h('text', { key: i, x: 18, y: 66 + i * (fs + 4) - (lines.length - 1) * 6, fill: N, style: { font: '900 ' + fs + 'px Nunito, system-ui, sans-serif', letterSpacing: '-.01em' } }, l); })) : null);
}
function ArticleCard(p) {
  var layout = p.layout || 'vertical';
  var cover = h('div', { className: 'ah-article-cover' }, p.cover ? h('img', { src: p.cover, alt: p.coverAlt || '', loading: 'lazy' }) : h(CoverArt, { category: p.category, art: p.coverArt, label: layout === 'compact' || layout === 'overlay' ? null : p.coverLabel, fit: layout === 'overlay' ? 'meet' : layout === 'compact' ? 'right' : undefined }));
  var by = h('div', { className: 'ah-article-by' }, p.author ? h('b', null, p.author) : null, p.author ? '·' : null, h('time', { dateTime: p.dateTime }, p.date), p.readingTime ? ['·', ' ' + p.readingTime] : null);
  return h('article', { className: cx('ah-card ah-card-hover ah-article', layout === 'featured' && 'ah-article-feat', layout === 'compact' && 'ah-article-compact', layout === 'overlay' && 'ah-article-ov', p.size === 'sm' && 'ah-article-sm', p.tone === 'dark' && 'ah-article-dark'), 'data-cat': catKey(p.category) },
    cover,
    h('div', { className: 'ah-article-body' }, p.category ? h('span', { className: 'ah-article-cat' }, p.category) : null,
      h(layout === 'featured' || layout === 'overlay' ? 'h2' : 'h3', { className: 'ah-article-title' }, p.title), layout !== 'compact' && p.excerpt ? h('p', { className: 'ah-article-ex' }, p.excerpt) : null,
      layout === 'compact' && p.tone === 'dark' && !p.date ? null : by),
    h('a', { className: 'ah-card-link', href: p.href || '#', 'aria-label': p.title }));
}

function ChartContainer(p) {
  var body = p.state === 'loading' ? h(Skeleton, { height: p.height || 200, radius: 12 }) : p.state === 'empty' ? h(EmptyState, { compact: true, mascot: 'empty', title: p.emptyTitle || tr('Not enough data yet'), description: p.emptyText || tr('Complete a few practices and your trend will appear here.') }) : p.children;
  return h('section', { className: 'ah-card ah-chart', 'aria-label': p.title, 'aria-busy': p.state === 'loading' || undefined },
    h('div', { className: 'ah-chart-head' }, h('div', null, h('h3', { className: 'ah-chart-title' }, p.title), p.description ? h('p', { className: 'ah-chart-desc' }, p.description) : null), p.actions || null),
    p.legend && p.state !== 'empty' ? h('div', { className: 'ah-legend' }, p.legend.map(function (l) { return h('span', { key: l.label }, h('i', { style: { background: l.color } }), l.label); })) : null,
    body);
}

function niceMax(v) { var m = Math.pow(10, Math.floor(Math.log10(v || 1))); var n = Math.ceil(v / m); return (n <= 2 ? 2 : n <= 5 ? 5 : 10) * m; }
function LineChart(p) {
  var labels = p.labels || []; var series = p.series || []; var H = p.height || 220, W = 640, padL = 36, padB = 26, padT = 10, padR = 12;
  var max = p.max || niceMax(Math.max.apply(null, series.reduce(function (a, s) { return a.concat(s.values); }, [1]))); var min = p.min || 0;
  var x = function (i) { return padL + (labels.length > 1 ? i / (labels.length - 1) : .5) * (W - padL - padR); }; var y = function (v) { return padT + (1 - (v - min) / (max - min)) * (H - padT - padB); };
  var hov = useState(null); var ticks = [0, .25, .5, .75, 1].map(function (f) { return min + f * (max - min); });
  return h('div', { className: 'ah-plot' },
    h('svg', { viewBox: '0 0 ' + W + ' ' + H, height: H, role: 'img', 'aria-label': p.label || 'Line chart', onMouseLeave: function () { hov[1](null); },
      onMouseMove: function (e) { var r = e.currentTarget.getBoundingClientRect(); var fx = (e.clientX - r.left) / r.width * W; var i = Math.round((fx - padL) / (W - padL - padR) * (labels.length - 1)); hov[1](Math.max(0, Math.min(labels.length - 1, i))); } },
      h('g', { className: 'ah-grid' }, ticks.map(function (t) { return h('line', { key: t, x1: padL, x2: W - padR, y1: y(t), y2: y(t) }); })),
      h('g', { className: 'ah-axis' }, ticks.map(function (t) { return h('text', { key: t, x: padL - 8, y: y(t) + 4, textAnchor: 'end' }, (p.format || String)(Math.round(t))); }),
        labels.map(function (l, i) { return (labels.length <= 12 || i % Math.ceil(labels.length / 8) === 0) ? h('text', { key: i, x: x(i), y: H - 6, textAnchor: 'middle' }, l) : null; })),
      hov[0] != null ? h('line', { className: 'ah-cross', x1: x(hov[0]), x2: x(hov[0]), y1: padT, y2: H - padB }) : null,
      series.map(function (s) { return h('g', { key: s.name }, h('polyline', { points: s.values.map(function (v, i) { return v == null ? null : x(i) + ',' + y(v); }).filter(Boolean).join(' '), fill: 'none', stroke: s.color, strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' }),
        s.values.map(function (v, i) { return v == null ? null : h('circle', { key: i, cx: x(i), cy: y(v), r: hov[0] === i ? 5 : (i === s.values.length - 1 ? 4 : 0), fill: s.color, stroke: 'var(--surface)', strokeWidth: 2 }); }),
        null); })),
    hov[0] != null ? h('div', { className: 'ah-plot-tip', style: { left: (x(hov[0]) / W * 100) + '%', top: Math.min.apply(null, series.map(function (s) { return y(s.values[hov[0]] || 0); })) / H * 100 + '%' } }, h('b', null, labels[hov[0]]),
      series.map(function (s) { return h('div', { key: s.name }, h('i', { style: { background: s.color } }), s.name + ': ' + (s.values[hov[0]] == null ? '—' : (p.format || String)(s.values[hov[0]]))); })) : null,
    p.table !== false ? h('details', { className: 'ah-chart-table' }, h('summary', null, tr('View as table')), h('table', null, h('thead', null, h('tr', null, h('th', null, p.xLabel || 'Period'), series.map(function (s) { return h('th', { key: s.name }, s.name); }))),
      h('tbody', null, labels.map(function (l, i) { return h('tr', { key: i }, h('td', null, l), series.map(function (s) { return h('td', { key: s.name }, s.values[i] == null ? '—' : (p.format || String)(s.values[i])); })); })))) : null);
}

function BarChart(p) {
  var items = p.items || []; var max = p.max || niceMax(Math.max.apply(null, items.map(function (i) { return i.value; }).concat([1])));
  var hov = useState(null);
  return h('div', { className: 'ah-plot', role: 'list', 'aria-label': p.label || 'Bar chart', style: { display: 'flex', flexDirection: 'column', gap: 12 } }, items.map(function (it, i) {
    var pct = it.value / max * 100;
    return h('div', { key: it.label, role: 'listitem', style: { display: 'grid', gridTemplateColumns: (p.labelWidth || 160) + 'px 1fr 56px', gap: 12, alignItems: 'center', position: 'relative' }, onMouseEnter: function () { hov[1](i); }, onMouseLeave: function () { hov[1](null); } },
      h('span', { className: 'ah-hint', style: { color: 'var(--ink)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, it.label),
      h('div', { style: { height: 12, background: 'var(--surface-sunken)', borderRadius: 4, position: 'relative' } }, h('div', { className: 'ah-fill', style: { width: pct + '%', borderRadius: 4, background: it.color || p.color || 'var(--blue-500)', opacity: hov[0] != null && hov[0] !== i ? .55 : 1 } })),
      h('span', { className: 'ah-num', style: { font: '700 14px/18px var(--ah-font-display)', textAlign: 'right' } }, (p.format || String)(it.value)),
      hov[0] === i && it.detail ? h('div', { className: 'ah-plot-tip', style: { left: '60%', top: 0 } }, h('b', null, it.label), it.detail) : null);
  }));
}

function DataTable(p) {
  var cols = p.columns || []; var rows = p.rows || []; var sel = useControlled(p.selected, [], p.onSelectionChange); var sort = useState(p.defaultSort || null);
  var sorted = rows.slice(); if (sort[0]) { var k = sort[0].key, d = sort[0].dir === 'asc' ? 1 : -1; sorted.sort(function (a, b) { return (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * d; }); }
  var allOn = rows.length && sel[0].length === rows.length;
  function toggle(id) { var s = sel[0].slice(); var i = s.indexOf(id); if (i >= 0) s.splice(i, 1); else s.push(id); sel[1](s); }
  return h('div', { className: 'ah-dt' },
    p.toolbar ? h('div', { className: 'ah-dt-tools' }, p.toolbar) : null,
    p.selectable && sel[0].length ? h('div', { className: 'ah-dt-bulk ah-on-dark', role: 'region', 'aria-label': tr('Bulk actions') }, h('span', null, sel[0].length + ' selected'), h('span', { style: { flex: 1 } }), (p.bulkActions || []).map(function (a) { return h(Button, { key: a.label, size: 'sm', variant: a.danger ? 'danger' : 'inverse', icon: a.icon, onClick: function () { a.onClick && a.onClick(sel[0]); } }, a.label); }), h(Button, { size: 'sm', variant: 'ghost', style: { color: '#fff' }, onClick: function () { sel[1]([]); } }, tr('Clear'))) : null,
    h('div', { className: 'ah-dt-scroll' }, h('table', { className: p.density === 'compact' ? 'ah-dt-compact' : undefined, 'aria-label': p.label, 'aria-busy': p.loading || undefined },
      h('thead', null, h('tr', null, p.selectable ? h('th', { className: 'ah-dt-sel' }, h(Checkbox, { 'aria-label': tr('Select all rows'), checked: !!allOn, indeterminate: !allOn && sel[0].length > 0, onChange: function () { sel[1](allOn ? [] : rows.map(function (r) { return r.id; })); } })) : null,
        cols.map(function (c) { var s = sort[0] && sort[0].key === c.key ? sort[0].dir : null;
          return h('th', { key: c.key, style: { width: c.width, textAlign: c.align }, 'aria-sort': s ? (s === 'asc' ? 'ascending' : 'descending') : undefined },
            c.sortable ? h('button', { type: 'button', onClick: function () { sort[1]({ key: c.key, dir: s === 'asc' ? 'desc' : 'asc' }); } }, c.label, h(Icon, { name: s === 'asc' ? 'chevron-up' : 'chevron-down', size: 14, style: { opacity: s ? 1 : .35 } })) : c.label); }))),
      h('tbody', null, p.loading ? Array.from({ length: 5 }).map(function (_, i) { return h('tr', { key: i }, p.selectable ? h('td', null, h(Skeleton, { width: 20, height: 20, radius: 6 })) : null, cols.map(function (c) { return h('td', { key: c.key }, h(Skeleton, { height: 14, width: c.key === 'id' ? 60 : '80%' })); })); })
        : !rows.length ? h('tr', null, h('td', { colSpan: cols.length + (p.selectable ? 1 : 0) }, p.empty || h(EmptyState, { compact: true, title: tr('No results'), description: tr('Try clearing a filter or searching another term.') })))
          : sorted.map(function (r) { var on = sel[0].indexOf(r.id) >= 0;
            return h('tr', { key: r.id, 'aria-selected': p.selectable ? on : undefined }, p.selectable ? h('td', null, h(Checkbox, { 'aria-label': tr('Select row ') + r.id, checked: on, onChange: function () { toggle(r.id); } })) : null,
              cols.map(function (c) { return h('td', { key: c.key, style: { textAlign: c.align } }, c.render ? c.render(r) : r[c.key]); })); })))),
    p.footer ? h('div', { className: 'ah-dt-foot' }, p.footer) : null);
}

function RichTextEditor(p) {
  var ref = useRef(null); var wc = useState(0);
  function cmd(c, v) { ref.current && ref.current.focus(); try { document.execCommand(c, false, v); } catch (e) { } count(); }
  function count() { var t = ref.current ? ref.current.innerText.trim() : ''; wc[1](t ? t.split(/\s+/).length : 0); if (p.onChange && ref.current) p.onChange(ref.current.innerHTML); }
  useEffect(function () { if (ref.current && p.defaultValue != null) { ref.current.innerHTML = p.defaultValue; count(); } }, []);
  var tools = [['bold', 'bold', 'Bold'], ['italic', 'italic', 'Italic'], ['underline', 'underline', 'Underline'], 0, ['heading-2', 'formatBlock', 'Heading', 'h2'], ['quote', 'formatBlock', 'Quote', 'blockquote'], ['list', 'insertUnorderedList', tr('Bulleted list')], ['list-ordered', 'insertOrderedList', tr('Numbered list')], 0, ['link', 'createLink', tr('Insert link')], ['image', 'image', tr('Insert image from Media')], 0, ['undo-2', 'undo', tr('Undo')], ['redo-2', 'redo', 'Redo']];
  return h('div', { className: 'ah-rte' },
    h('div', { className: 'ah-rte-bar', role: 'toolbar', 'aria-label': 'Formatting' }, tools.map(function (t, i) {
      if (!t) return h('span', { key: i, className: 'ah-rte-sep', 'aria-hidden': true });
      return h(IconButton, { key: i, icon: t[0], label: t[2], size: 'sm', tooltip: true, onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { if (t[1] === 'createLink') { var u = window.prompt('Link URL'); if (u) cmd('createLink', u); } else if (t[1] === 'image') { p.onInsertImage && p.onInsertImage(); } else cmd(t[1], t[3]); } });
    })),
    h('div', { ref: ref, className: 'ah-rte-area', contentEditable: !p.disabled, suppressContentEditableWarning: true, role: 'textbox', 'aria-multiline': true, 'aria-label': p.label || 'Article content', 'data-placeholder': p.placeholder || tr('Write your article…'), onInput: count }),
    h('div', { className: 'ah-rte-foot' }, h('span', { className: 'ah-num' }, wc[0] + ' words · ' + Math.max(1, Math.round(wc[0] / 220)) + ' min read'), p.saveState ? h(AutosaveIndicator, { state: p.saveState, savedAt: p.savedAt }) : null));
}

function WritingEditor(p) {
  var c = useControlled(p.value, p.defaultValue || '', p.onChange); var words = c[0].trim() ? c[0].trim().split(/\s+/).length : 0; var min = p.minWords || 250;
  return h('div', { className: 'ah-we' },
    h('label', { className: 'ah-sr', htmlFor: 'we-' + (p.task || 2) }, tr('Your answer for Task ') + (p.task || 2)),
    h('textarea', { id: 'we-' + (p.task || 2), value: c[0], placeholder: p.placeholder || tr('Start writing your response here…'), spellCheck: p.mode === 'exam' ? false : true, onChange: function (e) { c[1](e.target.value); }, disabled: p.disabled }),
    h('div', { className: 'ah-we-foot' }, h('span', { className: 'ah-we-count', 'data-under': words < min ? 'true' : undefined, 'aria-live': 'polite' }, h('b', null, words), tr(' words'), words < min ? ' · ' + (min - words) + ' more for the ' + min + '-word minimum' : ' · minimum reached'),
      h('span', { style: { marginLeft: 'auto' } }, h(AutosaveIndicator, { state: p.saveState || 'saved', savedAt: p.savedAt, onRetry: p.onRetry }))));
}


/* ---------------- Page shells ---------------- */
function PageHeader(p) {
  return h('div', { className: 'ah-ph' },
    p.crumbs ? h(Breadcrumb, { items: p.crumbs }) : null,
    h('div', { className: 'ah-ph-row' },
      p.mascot ? h(Mascot, { state: p.mascot, size: p.mascotSize || 56 }) : null,
      h('div', { style: { flex: 1, minWidth: 0 } }, p.over ? h('p', { className: 'ah-overline', style: { marginBottom: 6 } }, p.over) : null, h('h1', { className: 'ah-ph-title' }, p.title), p.sub ? h('p', { className: 'ah-ph-sub' }, p.sub) : null),
      p.actions ? h('div', { className: 'ah-ph-actions' }, p.actions) : null),
    p.children || null);
}
function AppShell(p) {
  return h('div', { className: 'ah-app', style: p.bg ? { background: 'var(--' + p.bg + ')' } : null },
    h(TopNav, { active: p.active, user: p.user === false ? undefined : (p.user || { name: 'Linh Tran', initials: 'LT' }), streak: p.streak == null ? 7 : p.streak, unread: p.unread == null ? 2 : p.unread, autoHide: false, onAskAimi: p.chat === false ? p.onAskAimi : function () { window.dispatchEvent(new CustomEvent('ah-chat')); } }),
    h('main', { className: cx('ah-main', p.wide && 'ah-main-wide', p.narrow && 'ah-main-narrow') }, p.children),
    p.chat === false ? null : h(AimiChat, { context: p.active }),
    h(ToastHost, null));
}
var ADMIN_NAV = [
  { g: ['Tổng quan', 'Overview'], items: [{ id: 'dashboard', icon: 'layout-grid', vi: 'Bảng điều khiển', en: 'Dashboard' }] },
  { g: ['Ngân hàng câu hỏi', 'Question Bank'], items: [{ id: 'passages', icon: 'file-text', vi: 'Passage', en: 'Passages' }, { id: 'questions', icon: 'list-checks', vi: 'Câu hỏi', en: 'Questions' }, { id: 'exams', icon: 'library', vi: 'Đề thi', en: 'Exams' }] },
  { g: ['Từ vựng', 'Vocabulary'], items: [{ id: 'words', icon: 'languages', vi: 'Từ & cụm từ', en: 'Words & phrases' }, { id: 'sets', icon: 'layers', vi: 'Bộ từ hệ thống', en: 'System sets' }, { id: 'ranks', icon: 'trophy', vi: 'XP & xếp hạng', en: 'XP & ranks' }] },
  { g: ['Góc kiến thức', 'Blog'], items: [{ id: 'articles', icon: 'square-pen', vi: 'Bài viết', en: 'Articles' }, { id: 'categories', icon: 'funnel', vi: 'Chuyên mục & thẻ', en: 'Categories & tags' }] },
  { g: ['Nội dung', 'Content'], items: [{ id: 'media', icon: 'image', vi: 'Thư viện media', en: 'Media' }, { id: 'submissions', icon: 'pen-line', vi: 'Bài nộp', en: 'Submissions', badge: 12 }] },
  { g: ['Hệ thống', 'System'], items: [{ id: 'users', icon: 'users', vi: 'Người dùng', en: 'Users' }, { id: 'roles', icon: 'shield', vi: 'Vai trò', en: 'Roles' }, { id: 'audit', icon: 'list', vi: 'Nhật ký', en: 'Audit log' }] }
];
var TEACH_NAV = [{ g: ['Giáo viên', 'Teacher'], items: [{ id: 'tdash', icon: 'layout-grid', vi: 'Tổng quan', en: 'Dashboard' }, { id: 'twriting', icon: 'pen-line', vi: 'Bài Writing', en: 'Writing' }, { id: 'tspeaking', icon: 'mic', vi: 'Bài Speaking', en: 'Speaking' }] }];
function AdminShell(p) {
  var lang = useLang().lang; var nav = p.teacher ? TEACH_NAV : ADMIN_NAV;
  return h('div', { className: 'ah-admin' },
    h('aside', { className: 'ah-admin-side ah-on-dark' },
      h('div', { className: 'ah-admin-brand' }, h(Logo, { height: 30, tone: 'dark' }), h('span', { className: 'ah-admin-role' }, p.teacher ? (lang === 'en' ? 'Teacher' : 'Giáo viên') : 'CMS')),
      h('nav', { 'aria-label': p.teacher ? 'Teacher' : 'Admin' }, nav.map(function (g, i) {
        return h('div', { key: i, className: 'ah-admin-group' }, h('p', null, lang === 'en' ? g.g[1] : g.g[0]),
          g.items.map(function (it) { return h('a', { key: it.id, href: '/' + (p.teacher ? 'teacher' : 'admin') + '/' + it.id, 'aria-current': p.active === it.id ? 'page' : undefined }, h(Icon, { name: it.icon, size: 18 }), lang === 'en' ? it.en : it.vi, it.badge ? h('span', { className: 'cm-navbadge ah-num' }, it.badge) : null); }));
      }))),
    h('div', { className: 'ah-admin-main' },
      h('header', { className: 'ah-admin-top' }, p.crumbs ? h(Breadcrumb, { items: p.crumbs }) : h('span'), h('div', { className: 'ah-topnav-tools' }, h(LangSwitch, { compact: true }), h(IconButton, { icon: 'bell', label: tr('Notifications'), size: 'sm' }), h(Dropdown, { align: 'end', items: accountItems(null, true), trigger: function (tg) { return h('button', { type: 'button', className: 'ah-avatar ah-focusable', 'aria-label': tr('Account: ') + ((window.__AH_STAFF ? window.__AH_STAFF.name : p.teacher ? 'Thu Hà' : 'Minh Anh')), 'aria-haspopup': 'menu', 'aria-expanded': tg.open, 'aria-controls': tg.id, onClick: tg.toggle }, (window.__AH_STAFF ? window.__AH_STAFF.name.split(' ').slice(-2).map(function (w) { return w[0]; }).join('') : p.teacher ? 'TH' : 'MA')); } }))),
      h('div', { className: 'ah-admin-body' },
        p.title ? h('div', { className: 'ah-ph-row', style: { marginBottom: 20 } }, h('div', { style: { flex: 1 } }, h('h1', { className: 'ah-ph-title', style: { fontSize: 26, lineHeight: '32px' } }, p.title), p.sub ? h('p', { className: 'ah-ph-sub' }, p.sub) : null), p.actions ? h('div', { className: 'ah-ph-actions' }, p.actions) : null) : null,
        p.children),
      h(ToastHost, null)));
}

/* Signature background: cracked eggs that grow from small & blurred to full size & sharp, then fade (hero / CTA only) */
var EGG_BOTTOM = 'M4.6 24 L11 20 L15 25 L20 19 L25 25 L29 20 L35.4 24 C36.6 27 37 29 37 31 C37 42 29 48 20 48 C11 48 3 42 3 31 C3 29 3.4 27 4.6 24Z';
var EGG_TOP = 'M4.6 24 C6 14 12 2 20 2 C28 2 34 14 35.4 24 L29 20 L25 25 L20 19 L15 25 L11 20Z';
var EGG_WHOLE = 'M20 2 C30 2 37 18 37 31 C37 42 29 48 20 48 C11 48 3 42 3 31 C3 18 10 2 20 2Z';
var EGG_CRACK = 'M6 25 L11 21 L15 26 L20 20 L25 26 L29 21';
var EGG_LAYOUT = [
  /* x%, y%, size, colour, kind, rotate, delay(s) — kept to edges and gutters so text stays clear */
  [1, 6, 44, 'chick', 'open', -14, 0], [3, 86, 26, 'blue', 'crack', 10, 2.2], [30, 2, 20, 'soft', 'crack', 18, 4.6],
  [38, 90, 34, 'chick', 'crack', -8, 1.2], [51, 18, 24, 'blue', 'open', 12, 5.4], [52, 62, 40, 'soft', 'open', -16, 3.1],
  [95, 6, 30, 'chick', 'crack', 14, 6.6], [96, 52, 22, 'blue', 'crack', -10, 0.8], [56, 88, 18, 'soft', 'crack', 6, 7.4],
  [60, 4, 16, 'chick', 'crack', -20, 8.2], [76, 92, 18, 'blue', 'crack', 20, 3.8], [88, 90, 22, 'chick', 'open', 8, 5.9]];
var EGG_FILL = { chick: ['var(--chick-400)', 'var(--chick-600)'], blue: ['var(--blue-500)', 'var(--blue-700)'], soft: ['var(--blue-100)', 'var(--blue-500)'], white: ['var(--surface)', 'var(--chick-400)'] };
function Egg(p) {
  var c = EGG_FILL[p.color] || EGG_FILL.chick;
  return h('svg', { viewBox: '-2 -8 44 58', width: p.size, height: p.size * 1.32, 'aria-hidden': true },
    p.kind === 'open'
      ? h(React.Fragment, null,
          h('path', { d: EGG_BOTTOM, fill: c[0] }),
          h('path', { d: 'M4.6 24 L11 20 L15 25 L20 19 L25 25 L29 20 L35.4 24', fill: 'none', stroke: c[1], strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' }),
          h('g', { transform: 'translate(-3 -7) rotate(-16 20 20)' }, h('path', { d: EGG_TOP, fill: c[0] }), h('path', { d: 'M10 14 C11 10 13 7 15 6', fill: 'none', stroke: 'rgba(255,255,255,.7)', strokeWidth: 2, strokeLinecap: 'round' })))
      : h(React.Fragment, null,
          h('path', { d: EGG_WHOLE, fill: c[0] }),
          h('path', { d: EGG_CRACK, fill: 'none', stroke: c[1], strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' }),
          h('path', { d: 'M10 16 C11 11 13 8 15 7', fill: 'none', stroke: 'rgba(255,255,255,.7)', strokeWidth: 2, strokeLinecap: 'round' })));
}
var EGG_EDGE = [
  /* only in the section's top/bottom padding and side gutters — for sections full of content */
  [1, 4, 34, 'chick', 'open', -14, 0], [12, 2, 18, 'blue', 'crack', 10, 2.4], [33, 3, 22, 'soft', 'crack', 18, 5.1],
  [58, 2, 16, 'chick', 'crack', -8, 1.3], [80, 3, 26, 'blue', 'open', 12, 6.2], [96.5, 8, 30, 'soft', 'crack', -16, 3.4],
  [97, 46, 22, 'chick', 'crack', 14, 7.3], [0.5, 52, 26, 'blue', 'crack', -10, 4.2], [96, 90, 32, 'chick', 'open', 6, 0.9],
  [70, 93, 18, 'soft', 'crack', -20, 8.1], [44, 94, 24, 'blue', 'crack', 20, 3.0], [18, 92, 20, 'chick', 'open', 8, 6.8],
  [1, 86, 18, 'soft', 'crack', -6, 5.6]];
function EggField(p) {
  var seed = p.seed || 0; var dur = p.duration || 9;
  var items = (p.items || (p.layout === 'edge' ? EGG_EDGE : EGG_LAYOUT)).map(function (e, i) {
    if (!seed) return e;
    var x = seed % 2 ? 100 - e[0] - 3 : e[0]; var y = e[1];
    var col = ['chick', 'blue', 'soft'][(['chick', 'blue', 'soft'].indexOf(e[3]) + seed) % 3];
    return [x, y, e[2], col, e[4], -e[5], (e[6] + seed * 1.7) % dur];
  }); var scale = p.scale || 1;
  var onDark = p.tone === 'dark';
  return h('div', { className: 'ah-eggfield' + (p.className ? ' ' + p.className : ''), 'aria-hidden': true, style: { '--egg-dur': dur + 's' } },
    items.slice(0, p.count || items.length).map(function (e, i) {
      var col = onDark && e[3] === 'soft' ? 'white' : e[3];
      return h('span', { key: i, className: 'ah-egg', style: { left: e[0] + '%', top: e[1] + '%', '--egg-r': e[5] + 'deg', animationDelay: (-e[6]) + 's', opacity: p.static ? .9 : undefined } },
        h(Egg, { size: Math.round(e[2] * scale), color: col, kind: e[4] }));
    }));
}

/* Landing hero decoration: Aimi climbing out of a capsule and waving (HeroMascotBadge),
   and the four skill icons pushed out of a navy capsule in layers (HeroSkillCluster). Decorative only. */
function HeroMascotBadge(p) {
  return h('span', { className: cx('ah-hmb', p.static && 'ah-static', p.className), 'aria-hidden': true, dangerouslySetInnerHTML: { __html: AIMI['hero-badge'] } });
}
var HSC = [
  { k: 'reading', icon: 'book-open', layer: 'in', x: 16, y: 12, s: 52, d: .45 },
  { k: 'writing', icon: 'pen-line', layer: 'in', x: 134, y: 34, s: 58, d: .7 },
  { k: 'listening', icon: 'headphones', layer: 'out', x: 64, y: -28, s: 60, d: .85, fx: 10, fy: 44 },
  { k: 'speaking', icon: 'mic', layer: 'out', x: 188, y: -20, s: 42, d: 1.05, fx: -46, fy: 40 }];
function HeroSkillCluster(p) {
  function dot(it) {
    return h('span', { key: it.k, className: 'ah-hsc-i ah-hsc-' + it.layer, style: { left: it.x, top: it.y, width: it.s, height: it.s, '--d': it.d + 's', '--fx': (it.fx || 0) + 'px', '--fy': (it.fy || 0) + 'px', '--c': 'var(--skill-' + it.k + ')' } },
      h('span', { className: 'ah-hsc-b' }, h(Icon, { name: it.icon, size: Math.round(it.s * .44) })));
  }
  return h('span', { className: cx('ah-hsc', p.static && 'ah-static', p.className), 'aria-hidden': true },
    h('span', { className: 'ah-hsc-cap' }, h('span', { className: 'ah-hsc-gloss' }), HSC.filter(function (i) { return i.layer === 'in'; }).map(dot)),
    HSC.filter(function (i) { return i.layer === 'out'; }).map(dot),
    h('span', { className: 'ah-hsc-star' }, h(StarMark, { size: 18, color: 'var(--navy-900)' })));
}

/* PracticeCard — cover card for the practice library: illustrated cover (topic icon on a skill-tinted gradient),
   attempt count, part badge, source tag + title, question types. */
var COVER_TONES = [['#FFE7A3', '#FFB84D'], ['#CFE0FF', '#7FA6FF'], ['#D8F3E8', '#5FC2A0'], ['#F6D9F5', '#C77DD6'], ['#FFE0D1', '#F08A5D'], ['#DDE3EE', '#8394B3'], ['#E4F0C8', '#9BC253'], ['#D4ECF7', '#4FA6CF']];
var PART_TONE = { 1: 'var(--chick-600)', 2: 'var(--blue-600)', 3: 'var(--skill-speaking)', 4: 'var(--skill-listening)' };
function PracticeCard(p) {
  var tone = COVER_TONES[(p.tone || 0) % COVER_TONES.length];
  var lang = useLang().lang;
  var attempts = (p.attempts || 0).toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
  return h('article', { className: cx('ah-pcard', p.className), 'data-skill': p.skill, 'data-title': p.title },
    h('div', { className: 'ah-pcard-cover', style: { background: 'radial-gradient(circle at 78% 30%, rgba(255,255,255,.55) 0 18%, transparent 19%), linear-gradient(135deg,' + tone[0] + ',' + tone[1] + ')' } },
      h('span', { className: 'ah-pcard-dots', 'aria-hidden': true }),
      h('span', { className: 'ah-pcard-art', 'aria-hidden': true }, h(Icon, { name: p.icon || 'book-open', size: 46, strokeWidth: 1.6 })),
      h('span', { className: 'ah-pcard-count' }, h(Icon, { name: 'users', size: 13 }), attempts + ' ' + tr('attempts')),
      p.part ? h('span', { className: 'ah-pcard-part', style: { background: PART_TONE[p.partTone || p.part] || 'var(--navy-900)' } }, p.partLabel || p.part) : null,
      p.status === 'completed' ? h('span', { className: 'ah-pcard-done' }, h(Icon, { name: 'circle-check', size: 13 }), p.result || tr('Completed')) : p.status === 'in-progress' ? h('span', { className: 'ah-pcard-done ah-pcard-doing' }, h(Icon, { name: 'clock', size: 13 }), tr('In progress')) : null),
    h('div', { className: 'ah-pcard-body' },
      h('h3', { className: 'ah-pcard-title ah-card-title' }, p.source ? h('span', { className: 'ah-pcard-src' }, '[' + p.source + '] ') : null, p.title),
      p.types && p.types.length ? h('ul', { className: 'ah-pcard-types' }, p.types.map(function (x) { return h('li', { key: x }, x); })) : null),
    h('a', { className: 'ah-pcard-link', href: p.href || '#', 'aria-label': (p.source ? p.source + ' — ' : '') + p.title }));
}

/* Discussion — comment thread under a library or test: composer, sort, pinned staff notes, likes, replies. */
function Discussion(p) {
  var list = useState(p.comments || []); var sort = useState('top'); var draft = useState('');
  var lang = useLang().lang;
  function n(x) { return x.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN'); }
  function post() { if (!draft[0].trim()) return; sort[1]('new'); list[1]([{ id: 'new' + Date.now(), author: p.me || 'Bạn', initials: p.meInitials || 'B', time: tr('just now'), text: draft[0], likes: 0, replies: [] }].concat(list[0])); draft[1](''); }
  var shown = list[0].slice().sort(function (a, b) { if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1; return sort[0] === 'top' ? (b.likes || 0) - (a.likes || 0) : 0; });
  return h('section', { className: 'ah-disc', 'aria-label': tr('Discussion') },
    h('div', { className: 'ah-disc-head' }, h('h2', { className: 'ah-disc-title' }, h(Icon, { name: 'message-circle', size: 22 }), h('b', null, n((p.count || 0) + list[0].length - (p.comments || []).length)), ' ' + tr('comments')),
      h('div', { className: 'ah-seg', role: 'tablist', 'aria-label': tr('Sort comments') }, [['top', tr('Top')], ['new', tr('Newest')]].map(function (o) { return h('button', { key: o[0], role: 'tab', className: 'ah-tab', 'aria-selected': sort[0] === o[0], onClick: function () { sort[1](o[0]); } }, o[1]); }))),
    h('div', { className: 'ah-disc-compose' }, h('span', { className: 'ah-avatar' }, p.meInitials || 'LT'),
      h('div', { style: { flex: 1 } }, h('textarea', { className: 'ah-disc-input', rows: 2, value: draft[0], onChange: function (e) { draft[1](e.target.value); }, placeholder: p.placeholder || tr('Ask a question or share a tip about these tests…'), 'aria-label': tr('Write a comment') }),
        h('div', { className: 'ah-disc-compose-foot' }, h('span', { className: 'ah-hint' }, p.rules || tr('Be kind and stay on topic. Don’t post answers to tests others haven’t done.')), h(Button, { size: 'sm', icon: 'send-horizontal', disabled: !draft[0].trim(), onClick: post }, tr('Post'))))),
    h('ol', { className: 'ah-disc-list' }, shown.map(function (c) { return h(Comment, { key: c.id, c: c, depth: 0 }); })),
    p.more ? h('div', { style: { textAlign: 'center' } }, h(Button, { variant: 'secondary', iconRight: 'chevron-down' }, tr('Show more comments'))) : null);
}
function Comment(p) {
  var c = p.c; var liked = useState(false); var open = useState(false); var rep = useState(false); var draft = useState(''); var extra = useState([]);
  var replies = (c.replies || []).concat(extra[0]);
  return h('li', { className: cx('ah-cmt', p.depth && 'ah-cmt-reply') },
    h('span', { className: 'ah-avatar', style: c.role === 'staff' ? { background: 'var(--chick-400)', color: 'var(--navy-900)' } : null }, c.initials || c.author.slice(0, 1)),
    h('div', { className: 'ah-cmt-main' },
      h('div', { className: 'ah-cmt-meta' }, h('b', null, c.author), c.role === 'staff' ? h(Badge, { tone: 'blue', icon: 'shield-check' }, tr('AimHigh team')) : null, c.pinned ? h(Badge, { tone: 'yellow', icon: 'pin' }, tr('Pinned')) : null, h('span', { className: 'ah-hint' }, c.time)),
      h('p', { className: 'ah-cmt-text' }, c.text),
      h('div', { className: 'ah-cmt-actions' },
        h('button', { type: 'button', className: 'ah-cmt-act', 'aria-pressed': liked[0], onClick: function () { liked[1](!liked[0]); } }, h(Icon, { name: 'thumbs-up', size: 16 }), (c.likes || 0) + (liked[0] ? 1 : 0)),
        p.depth ? null : h('button', { type: 'button', className: 'ah-cmt-act', onClick: function () { rep[1](!rep[0]); } }, h(Icon, { name: 'reply', size: 16 }), tr('Reply')),
        !p.depth && replies.length ? h('button', { type: 'button', className: 'ah-cmt-act ah-cmt-toggle', 'aria-expanded': open[0], onClick: function () { open[1](!open[0]); } }, h(Icon, { name: open[0] ? 'chevron-up' : 'chevron-down', size: 16 }), replies.length + ' ' + tr('replies')) : null),
      rep[0] ? h('div', { className: 'ah-disc-compose ah-cmt-replybox' }, h('textarea', { className: 'ah-disc-input', rows: 2, value: draft[0], onChange: function (e) { draft[1](e.target.value); }, placeholder: tr('Write a reply…'), 'aria-label': tr('Write a reply') }),
        h(Button, { size: 'sm', disabled: !draft[0].trim(), onClick: function () { extra[1](extra[0].concat([{ id: 'r' + Date.now(), author: 'Linh Tran', initials: 'LT', time: tr('just now'), text: draft[0], likes: 0 }])); draft[1](''); rep[1](false); open[1](true); } }, tr('Reply'))) : null,
      open[0] && replies.length ? h('ol', { className: 'ah-disc-list' }, replies.map(function (r) { return h(Comment, { key: r.id, c: r, depth: 1 }); })) : null));
}

/* ---------------- Ranks, avatar frames, leaderboards & games ---------------- */
var TIERS = [
  { id: 'bronze', en: 'Bronze', vi: 'Đồng', g: ['#F6C08E', '#C27A3E', '#7E4520'] },
  { id: 'silver', en: 'Silver', vi: 'Bạc', g: ['#FFFFFF', '#B7C1CF', '#5B6778'] },
  { id: 'gold', en: 'Gold', vi: 'Vàng', g: ['#FFF3B0', '#F2B632', '#946200'] },
  { id: 'platinum', en: 'Platinum', vi: 'Bạch kim', g: ['#E4FFFA', '#5CC8BA', '#16756B'] },
  { id: 'diamond', en: 'Diamond', vi: 'Kim cương', g: ['#E3EEFF', '#6C9BFF', '#2453D6'] },
  { id: 'master', en: 'Master', vi: 'Cao thủ', g: ['#F3E8FF', '#A874F5', '#6A2FC2'] },
  { id: 'legend', en: 'Legend', vi: 'Huyền thoại', g: ['#FFE9A3', '#F26B3A', '#B3261E'] }
];
function tierIndex(id) { for (var i = 0; i < TIERS.length; i++) if (TIERS[i].id === id) return i; return 0; }
function tierLabel(id, lang) { var t = TIERS[tierIndex(id)]; return lang === 'en' ? t.en : t.vi; }
var EMBLEM = { league: 'trophy', words: 'book-open', streak: 'flame', match: 'timer', gravity: 'egg', scramble: 'puzzle', duel: 'zap' };
function cleanId(raw, pre) { return pre + String(raw).replace(/[^a-zA-Z0-9_-]/g, ''); }
function fmtNum(n, lang) { return typeof n === 'number' ? n.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN') : n; }
function gradDef(id, g, vertical) {
  return h('linearGradient', { id: id, x1: 0, y1: 0, x2: vertical === false ? 1 : 0, y2: vertical === false ? 0 : 1 },
    h('stop', { offset: '0', stopColor: g[0] }), h('stop', { offset: '.5', stopColor: g[1] }), h('stop', { offset: '1', stopColor: g[2] }));
}
var WING = 'M37 -9 C45 -19 55 -20 60 -15 C54 -12 50 -10 47 -7 C54 -8 59 -5 61 -1 C54 0 49 0 45 1 C50 3 53 7 53 11 C47 10 42 8 38 5 Z';
var CROWN = 'M-16 -41 L-13 -58 L-5.5 -48 L0 -62 L5.5 -48 L13 -58 L16 -41 Z';
/* Frame artwork in a -64…64 box: the ornaments grow with the tier (rivets → wings → laurel & star → gems → diamond spikes → crown → flame aura). */
function frameArt(ti, gid) {
  var g = TIERS[ti].g; var F = 'url(#' + gid + ')', D = g[2]; var k = 0;
  function el(tag, a) { a.key = 'k' + (k++); return h(tag, a); }
  var ln = { stroke: D, strokeWidth: 1.3, strokeLinejoin: 'round' };
  var back = [], ring = [], front = [];
  if (ti === 6) for (var i = 0; i < 12; i++) back.push(el('path', { d: 'M-7 -38 C-7 -46 -1 -50 0 -61 C3 -51 7 -46 7 -38 Z', transform: 'rotate(' + (i * 30 + 15) + ')', fill: 'url(#' + gid + 'f)' }));
  if (ti === 1 || ti >= 3) { var sc = ti === 1 ? .94 : ti >= 5 ? 1.1 : 1; [1, -1].forEach(function (sd) { back.push(el('path', Object.assign({ d: WING, transform: 'scale(' + (sd * sc) + ' ' + sc + ')', fill: F }, ln))); }); }
  if (ti === 2) [18, 36, 54, 72, 108, 126, 144, 162].forEach(function (a) {
    var r = a * Math.PI / 180, x = 45 * Math.cos(r), y = 45 * Math.sin(r);
    back.push(el('path', Object.assign({ d: 'M0 0 C4 -3.6 10 -3.6 15 0 C10 3.6 4 3.6 0 0 Z', transform: 'translate(' + x + ' ' + y + ') rotate(' + (a < 90 ? a - 62 : a + 62) + ')', fill: F }, ln)));
  });
  ring.push(el('circle', { r: 44.6, fill: 'none', stroke: D, strokeWidth: 1.2, opacity: .6 }));
  ring.push(el('circle', { r: 41, fill: 'none', stroke: F, strokeWidth: 7 }));
  ring.push(el('circle', { r: 37.6, fill: 'none', stroke: '#fff', strokeOpacity: .75, strokeWidth: 1.1 }));
  if (ti <= 1) [0, 180].forEach(function (a) { front.push(el('circle', Object.assign({ cx: a ? -41 : 41, cy: 0, r: 3.4, fill: g[0] }, ln))); });
  if (ti === 4 || ti === 5) for (var j = 0; j < 8; j++) front.push(el('path', Object.assign({ d: 'M-4 -44 L0 -51.5 L4 -44 Z', transform: 'rotate(' + (j * 45 + 22.5) + ')', fill: F }, ln)));
  if (ti === 3 || ti >= 5) [45, 135, 225, 315].forEach(function (a) {
    var r = a * Math.PI / 180; front.push(el('path', Object.assign({ d: 'M0 -5.5 L4.2 0 L0 5.5 L-4.2 0 Z', transform: 'translate(' + (41 * Math.cos(r)) + ' ' + (41 * Math.sin(r)) + ')', fill: g[0] }, ln)));
  });
  if (ti === 2) front.push(el('path', { d: STAR_D, transform: 'translate(0 -49) scale(9.5)', fill: '#FFD75E', stroke: D, strokeWidth: .13, strokeLinejoin: 'round' }));
  if (ti === 3) { front.push(el('path', Object.assign({ d: 'M0 -61 L8 -56.5 L8 -47.5 L0 -43 L-8 -47.5 L-8 -56.5 Z', fill: F }, ln))); front.push(el('path', { d: 'M0 -57.5 L4.5 -55 L0 -52.5 Z', fill: '#fff', opacity: .8 })); }
  if (ti === 4) { front.push(el('path', Object.assign({ d: 'M0 -64 L12 -52 L0 -38 L-12 -52 Z', fill: F }, ln))); front.push(el('path', { d: 'M-12 -52 H12 M-5 -52 L0 -64 L5 -52 L0 -38 Z', fill: 'none', stroke: '#fff', strokeOpacity: .75, strokeWidth: 1 })); }
  if (ti >= 5) {
    front.push(el('path', Object.assign({ d: CROWN, fill: F }, ln)));
    [[-13, -58], [0, -62], [13, -58]].forEach(function (c) { front.push(el('circle', Object.assign({ cx: c[0], cy: c[1], r: 2.6, fill: ti === 6 ? '#FFD75E' : '#fff' }, ln))); });
    if (ti === 6) front.push(el('path', { d: STAR_D, transform: 'translate(0 -48.5) scale(5.4)', fill: '#FFD75E', stroke: D, strokeWidth: .16, strokeLinejoin: 'round' }));
  }
  return [h('defs', { key: 'defs' }, gradDef(gid, g), gradDef(gid + 'f', ['#FFE9A3', '#FFB020', '#F26B3A']))].concat(back, ring, front);
}
function AvatarFrame(p) {
  var lang = useLang().lang; var size = p.size || 64; var ti = tierIndex(p.tier || 'bronze'); var T0 = TIERS[ti];
  var gid = cleanId(useId(), 'af');
  var showLv = p.level != null && size >= 40 && p.showLevel !== false; var em = p.emblem && EMBLEM[p.emblem] && size >= 48;
  var label = p.label || ((p.name ? p.name + ' · ' : '') + tr('{tier} frame', { tier: lang === 'en' ? T0.en : T0.vi }) + (p.level != null ? ' · Lv ' + p.level : ''));
  return h('span', { className: cx('ah-af', p.className), 'data-tier': T0.id, 'data-locked': p.locked ? 'true' : undefined, role: 'img', 'aria-label': label, style: Object.assign({ width: size, height: size, '--af': size + 'px' }, p.style) },
    h('svg', { className: 'ah-af-art', viewBox: '-64 -64 128 128', 'aria-hidden': true, focusable: 'false' }, frameArt(ti, gid)),
    h('span', { className: 'ah-af-face', 'aria-hidden': true, style: p.tone ? { background: p.tone } : null }, p.src ? h('img', { src: p.src, alt: '' }) : (p.initials || '')),
    showLv ? h('span', { className: 'ah-af-lv', 'aria-hidden': true }, 'Lv ' + p.level) : null,
    em ? h('span', { className: 'ah-af-em', 'aria-hidden': true, style: { background: 'var(--tier-' + T0.id + ')' } }, h(Icon, { name: EMBLEM[p.emblem], size: Math.max(10, Math.round(size * .13)) })) : null,
    p.locked ? h('span', { className: 'ah-af-lock', 'aria-hidden': true }, h(Icon, { name: 'lock', size: Math.max(12, Math.round(size * .2)) })) : null);
}
function TierBadge(p) {
  var lang = useLang().lang; var ti = tierIndex(p.tier); var T0 = TIERS[ti]; var size = p.size || 24;
  var gid = cleanId(useId(), 'tb'); var W = '#fff';
  var marks = [
    h('path', { d: 'M13 24.5 L20 18.5 L27 24.5', fill: 'none', stroke: W, strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    h('path', { d: 'M13 21 L20 15.5 L27 21 M13 28.5 L20 23 L27 28.5', fill: 'none', stroke: W, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    h('path', { d: STAR_D, transform: 'translate(20 23) scale(8.5)', fill: W }),
    h('path', { d: 'M20 14 L27 18 L27 26.5 L20 30.5 L13 26.5 L13 18 Z', fill: W }),
    h('path', { d: 'M20 13 L28.5 22 L20 32 L11.5 22 Z M11.5 22 H28.5', fill: W, stroke: T0.g[2], strokeWidth: .9, strokeLinejoin: 'round' }),
    h('path', { d: 'M11.5 29 L13 17 L17.2 22.5 L20 14 L22.8 22.5 L27 17 L28.5 29 Z', fill: W, strokeLinejoin: 'round' }),
    h('g', null, h('path', { d: 'M11.5 29 L13 17 L17.2 22.5 L20 14 L22.8 22.5 L27 17 L28.5 29 Z', fill: '#FFD75E', stroke: '#fff', strokeWidth: 1.2, strokeLinejoin: 'round' }), h('path', { d: STAR_D, transform: 'translate(20 24.5) scale(3.6)', fill: T0.g[2] }))][ti];
  var name = (lang === 'en' ? T0.en : T0.vi) + (p.division ? ' ' + p.division : '');
  return h('span', { className: cx('ah-tier', p.className), 'data-tier': T0.id, title: p.label === false ? name : undefined, role: p.label === false ? 'img' : undefined, 'aria-label': p.label === false ? name : undefined },
    h('svg', { width: size, height: Math.round(size * 1.125), viewBox: '0 0 40 45', 'aria-hidden': true, focusable: 'false' },
      h('defs', null, gradDef(gid, T0.g)),
      h('path', { d: 'M20 1.5 L37 7.5 V21 C37 32 29.5 40 20 43.5 C10.5 40 3 32 3 21 V7.5 Z', fill: 'url(#' + gid + ')', stroke: T0.g[2], strokeWidth: 1.6, strokeLinejoin: 'round' }),
      h('path', { d: 'M20 6 L32.5 10.5 V21 C32.5 29.5 27 35.5 20 38.5 C13 35.5 7.5 29.5 7.5 21 V10.5 Z', fill: 'rgba(0,0,0,.12)', stroke: '#fff', strokeOpacity: .55, strokeWidth: 1.2 }),
      marks),
    p.label === false ? null : h('span', { className: 'ah-tier-name' }, p.label || name));
}
function Leaderboard(p) {
  var lang = useLang().lang; var rows = p.rows || []; var fmt = p.format || function (v) { return fmtNum(v, lang); };
  var z = p.zones || {}; var total = p.total || rows.length; var size = p.compact ? 40 : 48;
  var podium = p.podium ? rows.filter(function (r) { return r.rank <= 3; }) : [];
  var list = p.podium ? rows.filter(function (r) { return r.rank > 3; }) : rows;
  function val(r) { return h('span', { className: 'ah-lb-val' }, r.valueLabel != null ? r.valueLabel : fmt(r.value), p.unit ? h('small', null, ' ' + p.unit) : null); }
  function row(r) {
    return h('li', { key: 'r' + r.rank + r.name, className: cx('ah-lb-row', r.me && 'ah-lb-me'), 'aria-current': r.me ? 'true' : undefined,
      'data-zone': z.up && r.rank <= z.up ? 'up' : z.down && r.rank > total - z.down ? 'down' : undefined },
      h('span', { className: 'ah-lb-rank', 'data-medal': r.rank <= 3 && p.medals !== false ? r.rank : undefined }, r.rank),
      h(AvatarFrame, { size: size, tier: r.tier, emblem: r.emblem, initials: r.initials, level: r.level, name: r.name, tone: r.tone }),
      h('span', { className: 'ah-lb-who' }, h('b', null, r.name, r.me ? h('span', { className: 'ah-lb-you' }, tr('You')) : null),
        h('span', { className: 'ah-lb-sub' }, h(TierBadge, { tier: r.tier, size: 14, division: r.division }), r.sub ? h('span', null, r.sub) : null)),
      r.delta != null ? h('span', { className: 'ah-lb-delta', 'data-dir': r.delta > 0 ? 'up' : r.delta < 0 ? 'down' : 'same', title: r.delta > 0 ? tr('Up {n}', { n: r.delta }) : r.delta < 0 ? tr('Down {n}', { n: -r.delta }) : tr('No change') },
        h(Icon, { name: r.delta > 0 ? 'arrow-up' : r.delta < 0 ? 'arrow-down' : 'minus', size: 14 }), r.delta ? Math.abs(r.delta) : null) : null,
      val(r));
  }
  var items = []; var prev = null; var downDone = false;
  list.forEach(function (r, i) {
    if (prev != null && r.rank > prev + 1) items.push(h('li', { key: 'gap' + i, className: 'ah-lb-gap', 'aria-hidden': true }, h(Icon, { name: 'ellipsis', size: 18 })));
    if (z.down && !downDone && r.rank > total - z.down) { downDone = true; items.push(h('li', { key: 'zd', className: 'ah-lb-zone', 'data-zone': 'down' }, h(Icon, { name: 'chevrons-down', size: 16 }), tr('Demotion zone'))); }
    items.push(row(r));
    if (z.up && r.rank === z.up) items.push(h('li', { key: 'zu', className: 'ah-lb-zone', 'data-zone': 'up' }, h(Icon, { name: 'chevrons-up', size: 16 }), tr('Promotion zone — top {n} move up', { n: z.up })));
    prev = r.rank;
  });
  return h('div', { className: cx('ah-lb', p.compact && 'ah-lb-compact', p.className) },
    podium.length ? h('div', { className: 'ah-lb-podium' }, [2, 1, 3].map(function (n) {
      var r = podium.filter(function (x) { return x.rank === n; })[0]; if (!r) return null;
      return h('div', { key: n, className: cx('ah-pod', r.me && 'ah-lb-me'), 'data-place': n },
        h(AvatarFrame, { size: n === 1 ? 104 : 84, tier: r.tier, emblem: r.emblem, initials: r.initials, level: r.level, name: r.name, tone: r.tone }),
        h('b', { className: 'ah-pod-name' }, r.name), val(r), h('span', { className: 'ah-pod-step' }, n));
    })) : null,
    h('ol', { className: 'ah-lb-list', 'aria-label': p.label || tr('Leaderboard') }, items));
}
function LeagueCard(p) {
  var lang = useLang().lang; var T0 = TIERS[tierIndex(p.tier)]; var up = p.up || 7, down = p.down || 5, total = p.total || 30;
  var zone = p.rank <= up ? 'up' : p.rank > total - down ? 'down' : 'safe'; var name = lang === 'en' ? T0.en : T0.vi;
  return h(p.href ? 'a' : 'section', { className: cx('ah-card ah-league', p.compact && 'ah-league-compact', p.href && 'ah-card-hover'), href: p.href, 'data-tier': T0.id },
    h(TierBadge, { tier: p.tier, size: p.compact ? 40 : 56, label: false }),
    h('div', { className: 'ah-league-main' },
      h('span', { className: 'ah-overline' }, p.week ? tr('Weekly league · week {w}', { w: p.week }) : tr('Weekly league')),
      h('b', { className: 'ah-league-name' }, tr('{tier} league', { tier: name })),
      h('span', { className: 'ah-league-rank' }, tr('Rank {rank} of {total}', { rank: p.rank, total: total }), ' · ', h('b', null, fmtNum(p.xp, lang) + ' XP')),
      h('span', { className: 'ah-league-zone', 'data-zone': zone }, h(Icon, { name: zone === 'up' ? 'chevrons-up' : zone === 'down' ? 'chevrons-down' : 'shield-check', size: 16 }),
        zone === 'up' ? tr('Promotion zone') : zone === 'down' ? tr('Demotion zone — earn XP to stay') : tr('Top {n} move up', { n: up }))),
    p.endsIn ? h('span', { className: 'ah-league-ends' }, h(Icon, { name: 'clock', size: 14 }), tr('Ends in {t}', { t: p.endsIn })) : null);
}
var GAME_INFO = { match: ['Match', 'timer', 'blue-50'], gravity: ['Gravity', 'egg', 'chick-100'], scramble: ['Word scramble', 'puzzle', 'skill-listening-soft'], duel: ['Quick duel 1v1', 'zap', 'navy-900'] };
function GameArt(p) {
  var g = p.game; var N = '#0B1F3A', Y = '#FFD75E', B = '#2E62F0', W = '#fff';
  var font = { fontFamily: 'Nunito, system-ui, sans-serif', fontWeight: 900 };
  var art;
  if (g === 'match') art = [
    h('g', { key: 1, transform: 'rotate(-9 82 64)' }, h('rect', { x: 46, y: 24, width: 72, height: 80, rx: 12, fill: W, stroke: N, strokeWidth: 3 }), h('text', { x: 82, y: 70, textAnchor: 'middle', fontSize: 15, fill: N, style: font }, 'habitat')),
    h('g', { key: 2, transform: 'rotate(8 158 60)' }, h('rect', { x: 122, y: 20, width: 72, height: 80, rx: 12, fill: W, stroke: B, strokeWidth: 3 }), h('rect', { x: 134, y: 48, width: 48, height: 6, rx: 3, fill: '#C9D6F5' }), h('rect', { x: 134, y: 60, width: 34, height: 6, rx: 3, fill: '#C9D6F5' })),
    h('circle', { key: 3, cx: 120, cy: 100, r: 14, fill: '#1F9D55', stroke: W, strokeWidth: 3 }), h('path', { key: 4, d: 'M113 100 L118 105 L127 95', fill: 'none', stroke: W, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    h('path', { key: 5, d: 'M204 22 L196 40 H206 L198 58', fill: 'none', stroke: Y, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' })];
  else if (g === 'gravity') art = [[60, 34, -10, .9], [124, 66, 6, 1.05], [186, 26, 14, .8]].map(function (e, i) {
    return h('g', { key: i, transform: 'translate(' + e[0] + ' ' + e[1] + ') rotate(' + e[2] + ') scale(' + e[3] + ')' },
      h('path', { d: 'M-4 -40 V-24 M4 -44 V-26', stroke: '#F2B632', strokeWidth: 3, strokeLinecap: 'round', opacity: .55 }),
      h('ellipse', { cx: 0, cy: 0, rx: 17, ry: 22, fill: W, stroke: N, strokeWidth: 3 }),
      h('path', { d: 'M-15 -3 L-8 -8 L-3 -2 L3 -9 L8 -3 L15 -7', fill: 'none', stroke: N, strokeWidth: 2.5, strokeLinejoin: 'round' }));
  }).concat([h('path', { key: 'gr', d: 'M0 108 Q60 98 120 106 T240 104 V120 H0 Z', fill: '#F2B632' })]);
  else if (g === 'scramble') art = ['R', 'D', 'W', 'O', 'S'].map(function (c, i) {
    var rot = [-10, 6, -4, 9, -7][i];
    return h('g', { key: i, transform: 'translate(' + (40 + i * 40) + ' ' + (60 + (i % 2 ? 8 : -6)) + ') rotate(' + rot + ')' },
      h('rect', { x: -17, y: -19, width: 34, height: 38, rx: 8, fill: W, stroke: N, strokeWidth: 3 }), h('rect', { x: -17, y: 13, width: 34, height: 6, rx: 3, fill: '#C9D6F5' }),
      h('text', { x: 0, y: 7, textAnchor: 'middle', fontSize: 20, fill: N, style: font }, c));
  }).concat([h('path', { key: 'a', d: 'M60 104 C100 118 140 118 180 104', fill: 'none', stroke: B, strokeWidth: 3, strokeLinecap: 'round', strokeDasharray: '2 7' })]);
  else art = [
    h('circle', { key: 1, cx: 64, cy: 62, r: 30, fill: '#2E62F0', stroke: Y, strokeWidth: 4 }), h('text', { key: 2, x: 64, y: 70, textAnchor: 'middle', fontSize: 22, fill: W, style: font }, 'LT'),
    h('circle', { key: 3, cx: 176, cy: 62, r: 30, fill: '#6A2FC2', stroke: W, strokeWidth: 4 }), h('text', { key: 4, x: 176, y: 70, textAnchor: 'middle', fontSize: 22, fill: W, style: font }, 'MK'),
    h('path', { key: 5, d: 'M126 22 L110 64 H124 L112 102 L136 56 H122 Z', fill: Y, stroke: N, strokeWidth: 2.5, strokeLinejoin: 'round' })];
  return h('svg', { viewBox: '0 0 240 120', width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': true, focusable: 'false' }, art);
}
function GameCard(p) {
  var lang = useLang().lang; var info = GAME_INFO[p.game] || GAME_INFO.match;
  return h('article', { className: cx('ah-card ah-game', p.compact && 'ah-game-compact', p.className), 'data-game': p.game },
    h('div', { className: 'ah-game-cover', style: { background: 'var(--' + info[2] + ')' } }, h(GameArt, { game: p.game }),
      p.badge ? h('span', { className: 'ah-game-badge' }, p.badge) : null),
    h('div', { className: 'ah-game-body' },
      h('h3', { className: 'ah-game-title' }, h(Icon, { name: info[1], size: 18 }), p.title || tr(info[0])),
      p.description && !p.compact ? h('p', { className: 'ah-game-desc' }, p.description) : null,
      h('div', { className: 'ah-game-foot' },
        h('span', { className: 'ah-game-best' }, p.best ? [h(Icon, { key: 'i', name: 'trophy', size: 14 }), h('span', { key: 't' }, tr('Best'), ' ', h('b', null, p.best))] : tr('No record yet')),
        p.tier ? h(TierBadge, { tier: p.tier, size: 16 }) : null),
      h(Button, { size: 'sm', variant: p.primary ? 'primary' : 'secondary', iconRight: 'play', href: p.href, onClick: p.onPlay, block: true }, p.cta || tr('Play game'))));
}

/* ---------------- AimiChat: floating chatbot, bottom-right ----------------
   Rendered by AppShell on every student page. The conversation lives in a module store so it survives page changes.
   Open it from anywhere: window.dispatchEvent(new CustomEvent('ah-chat', { detail: { ask: 'plan' } })) */
var CHAT = { open: false, mopen: false, msgs: null, greeted: false, seen: false };
var CHAT_Q = {
  week: ['Tuần này mình học bao lâu?', 'How long did I study this week?'],
  weak: ['Kỹ năng nào mình yếu nhất?', 'What is my weakest skill?'],
  band: ['Dự đoán band của mình', 'Predict my band'],
  plan: ['Hôm nay nên học gì?', 'What should I study today?'],
  vocab: ['Hôm nay cần ôn bao nhiêu từ?', 'How many words are due today?'],
  memo: ['Mẹo nhớ từ lâu hơn', 'Tips to remember words longer'],
  mh: ['Mẹo làm Matching Headings', 'Matching Headings tips'],
  hist: ['Mấy bài gần nhất của mình?', 'Show my latest attempts'],
  streak: ['Chuỗi ngày học của mình', 'My study streak']
};
var CHAT_CHIPS = {
  progress: ['week', 'weak', 'band', 'plan', 'hist'],
  vocabulary: ['vocab', 'memo', 'plan', 'week'],
  practice: ['plan', 'mh', 'weak', 'week'],
  dashboard: ['plan', 'week', 'streak', 'weak'],
  _: ['plan', 'week', 'weak', 'band']
};
function chatNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
function chatIntent(q) {
  var s = chatNorm(q);
  if (/^(hi|hello|hey|chao|xin chao|alo)\b/.test(s)) return 'hello';
  if (/cam on|thank/.test(s)) return 'thanks';
  if (/matching|heading/.test(s)) return 'mh';
  if (/meo nho|nho tu|nho lau|remember|ghi nho/.test(s)) return 'memo';
  if (/tu vung|vocab|flashcard|on tu|tu can on|due/.test(s)) return 'vocab';
  if (/chuoi|streak|lien tiep/.test(s)) return 'streak';
  if (/lich su|history|gan nhat|gan day|latest|recent|bai da lam/.test(s)) return 'hist';
  if (/tuan|thoi gian|bao lau|week|how long|study time|bao nhieu phut|bao nhieu gio/.test(s)) return 'week';
  if (/yeu|weak|kem|cai thien|improve|sai nhieu/.test(s)) return 'weak';
  if (/band|diem|score|du doan|predict|overall/.test(s)) return 'band';
  if (/nen hoc|hoc gi|goi y|ke hoach|plan|today|hom nay|next|suggest|lo trinh/.test(s)) return 'plan';
  return 'fallback';
}
/* Replies are stored as intent keys and rendered in the current language, so switching VI/EN rewrites the whole thread. */
function chatReply(key, t) {
  switch (key) {
    case 'welcome': return { paras: [t('Chào Linh! Mình là **Aimi**, trợ lý học tập của bạn.', 'Hi Linh! I’m **Aimi**, your study assistant.'), t('Mình đọc được số liệu tiến bộ, lịch sử làm bài và có thể gợi ý nên luyện gì tiếp. Bạn muốn bắt đầu từ đâu?', 'I can read your progress and history, and suggest what to practise next. Where shall we start?')] };
    case 'hello': return { paras: [t('Chào bạn! Hỏi mình bất cứ điều gì về việc học IELTS nhé — ví dụ thời gian học tuần này hay kỹ năng cần cải thiện.', 'Hi there! Ask me anything about your IELTS study — like this week’s study time or which skill to work on.')] };
    case 'thanks': return { paras: [t('Không có gì! Nhỏ mà đều mỗi ngày là bạn sẽ tới **Band 7.0**. Cần gì cứ gọi Aimi nhé.', 'Any time! Small and steady every day gets you to **Band 7.0**. Call me whenever you need.')] };
    case 'week': return {
      paras: [t('Tuần này (**05/10 – 11/10**) bạn đã học **2h 25m** và nộp **6 bài**:', 'This week (**05/10 – 11/10**) you studied **2h 25m** and submitted **6 tests**:')],
      stats: [['2h 25m', t('Thời gian', 'Study time')], ['6', t('Bài đã nộp', 'Submitted')], ['4/4', t('Ngày có học', 'Days studied')]],
      list: [t('Reading 2 · Listening 2 · Writing 1 · Speaking 1', 'Reading 2 · Listening 2 · Writing 1 · Speaking 1'), t('Ít hơn tuần trước **1h 06m** — học thêm 25 phút mỗi ngày còn lại là bạn vượt tuần trước.', '**1h 06m** less than last week — 25 more minutes on each remaining day beats last week.')],
      links: [[t('Xem thống kê tuần', 'See weekly stats'), '/progress']]
    };
    case 'weak': return {
      paras: [t('Dựa trên 30 ngày gần đây, điểm cần ưu tiên nhất là **Reading · Matching Headings**: đúng **52%** (13/25 câu), thấp hơn các dạng khác ~20%.', 'Over the last 30 days, your top priority is **Reading · Matching Headings**: **52%** correct (13/25), about 20% below your other types.'),
        t('Ở kỹ năng tổng, **Writing** và **Speaking** đang ở Band 6.0 — thấp hơn mục tiêu 7.0 một bậc.', 'By skill, **Writing** and **Speaking** sit at Band 6.0 — one step below your 7.0 target.')],
      links: [[t('Luyện Matching Headings', 'Practise Matching Headings'), '/practice']]
    };
    case 'band': return {
      paras: [t('Band ước tính hiện tại của bạn (không phải điểm chính thức):', 'Your current estimated Band (not an official score):')],
      stats: [['7.0', 'Reading'], ['6.5', 'Listening'], ['6.0', 'Writing'], ['6.0', 'Speaking']],
      list: [t('Overall ước tính **≈ 6.5**', 'Estimated overall **≈ 6.5**'), t('Để chạm **7.0**: nâng Writing và Speaking lên 6.5 — mỗi tuần thêm 2 bài Writing Task 2 có chấm.', 'To reach **7.0**: lift Writing and Speaking to 6.5 — add two marked Writing Task 2 essays a week.')]
    };
    case 'plan': return {
      paras: [t('Gợi ý cho hôm nay (~35 phút), theo đúng điểm yếu của bạn:', 'A ~35-minute plan for today, aimed at your weak spots:')],
      list: [t('**12 phút** · Matching Headings — Environment (7 câu)', '**12 min** · Matching Headings — Environment (7 questions)'), t('**10 phút** · Ôn 18 từ vựng đến hạn', '**10 min** · Review 18 words due today'), t('**13 phút** · Speaking Part 2 — ghi âm 1 câu trả lời', '**13 min** · Speaking Part 2 — record one answer')],
      links: [[t('Mở Luyện đề', 'Open Practice'), '/practice'], [t('Ôn từ vựng', 'Review words'), '/vocabulary']]
    };
    case 'vocab': return {
      paras: [t('Hôm nay bạn có **18 từ đến hạn ôn**. Ôn trong khoảng 10 phút là đủ giữ trí nhớ.', 'You have **18 words due** today. About 10 minutes keeps them fresh.')],
      stats: [['385', t('Đã thuộc', 'Mastered')], ['42', t('Đang học', 'Learning')], ['18', t('Cần ôn', 'Due')]],
      links: [[t('Ôn ngay', 'Review now'), '/vocabulary']]
    };
    case 'memo': return {
      paras: [t('3 mẹo để nhớ từ lâu hơn:', 'Three ways to keep words longer:')],
      list: [t('Ôn đúng hạn — Flashcard của AimHigh tự giãn lịch ôn (1 → 3 → 7 ngày).', 'Review on schedule — AimHigh flashcards space reviews out (1 → 3 → 7 days).'), t('Tự đặt 1 câu ví dụ về chính bạn cho mỗi từ mới.', 'Write one example sentence about yourself for each new word.'), t('Gom từ theo chủ đề IELTS (Environment, Technology…) thay vì học rời rạc.', 'Group words by IELTS topic (Environment, Technology…) instead of loose lists.')]
    };
    case 'mh': return {
      paras: [t('Mẹo làm **Matching Headings** nhanh và chắc hơn:', 'Make **Matching Headings** faster and safer:')],
      list: [t('Đọc câu đầu + câu cuối mỗi đoạn trước, tìm ý chính.', 'Read the first and last sentence of each paragraph for the main idea.'), t('Gạch các heading chỉ khớp một chi tiết nhỏ — đó thường là bẫy.', 'Cross out headings that match only a detail — they are usually traps.'), t('Làm đoạn dễ trước, đoạn khó để cuối khi còn ít heading.', 'Do easy paragraphs first; leave hard ones for when fewer headings remain.')],
      links: [[t('Luyện ngay', 'Practise now'), '/practice']]
    };
    case 'hist': return {
      paras: [t('3 bài gần nhất của bạn:', 'Your three latest attempts:')],
      list: [t('**08/10** · Listening Test 3 (Section 1–2) — 17/20', '**08/10** · Listening Test 3 (Sections 1–2) — 17/20'), t('**07/10** · Writing Task 2 — Technology & jobs — Band 6.5', '**07/10** · Writing Task 2 — Technology & jobs — Band 6.5'), t('**07/10** · Speaking Part 1 — Hometown & hobbies — Band 6.0', '**07/10** · Speaking Part 1 — Hometown & hobbies — Band 6.0')],
      links: [[t('Xem toàn bộ lịch sử', 'See full history'), '/history']]
    };
    case 'streak': return {
      paras: [t('Bạn đang có chuỗi **7 ngày** nộp bài liên tiếp. Hôm nay đã có 1 bài nên chuỗi vẫn giữ.', 'You’re on a **7-day** submission streak. You already submitted today, so it’s safe.'), t('Kỷ lục của bạn là **21 ngày**. Giữ nhịp thêm 2 tuần nữa là phá kỷ lục!', 'Your record is **21 days**. Keep going two more weeks to beat it!')]
    };
    default: return { paras: [t('Mình chưa chắc hiểu ý bạn. Mình có thể giúp:', 'I’m not sure I got that. I can help with:')], list: [t('Thời gian học tuần này', 'This week’s study time'), t('Kỹ năng cần cải thiện', 'Skills to improve'), t('Dự đoán band', 'Band estimate'), t('Gợi ý bài luyện hôm nay', 'Today’s practice plan')] };
  }
}
function chatRich(s) { return String(s).split(/\*\*(.+?)\*\*/).map(function (part, i) { return i % 2 ? h('b', { key: i }, part) : part; }); }
function ChatBody(p) {
  var r = chatReply(p.k, p.t);
  return h(R.Fragment, null,
    (r.paras || []).map(function (x, i) { return h('p', { key: 'p' + i }, chatRich(x)); }),
    r.stats ? h('div', { className: 'ah-cb-stats', style: { gridTemplateColumns: 'repeat(' + r.stats.length + ', 1fr)' } }, r.stats.map(function (s) { return h('div', { key: s[1] }, h('b', { className: 'ah-num' }, s[0]), h('span', null, s[1])); })) : null,
    r.list ? h('ul', null, r.list.map(function (x, i) { return h('li', { key: i }, chatRich(x)); })) : null,
    r.links ? h('div', { className: 'ah-cb-links' }, r.links.map(function (l) { return h('a', { key: l[1], href: l[1], className: 'ah-cb-link' }, l[0], h(Icon, { name: 'arrow-right', size: 14 })); })) : null);
}
function AimiChat(p) {
  var t = useT(); var lang = useLang().lang;
  var M = !!p.mobile; var st = useState(M ? CHAT.mopen : CHAT.open); var open = st[0];
  var msgs = useState(CHAT.msgs || [{ from: 'aimi', k: 'welcome' }]);
  var busy = useState(false); var draft = useState(''); var hello = useState(false);
  var logRef = useRef(null); var inRef = useRef(null); var fabRef = useRef(null); var timer = useRef(null); var id = useId();
  var chips = CHAT_CHIPS[p.context] || CHAT_CHIPS._;
  function setOpen(v) { if (M) CHAT.mopen = v; else CHAT.open = v; if (v) { CHAT.seen = true; CHAT.greeted = true; hello[1](false); } st[1](v); }
  function push(list) { CHAT.msgs = list; msgs[1](list); }
  function ask(text, key) {
    var q = String(text || '').trim(); if (!q || busy[0]) return;
    var k = key || chatIntent(q); var next = msgs[0].concat([{ from: 'me', text: q }]);
    push(next); draft[1](''); busy[1](true); if (inRef.current) inRef.current.style.height = 'auto';
    clearTimeout(timer.current);
    timer.current = setTimeout(function () { busy[1](false); push(next.concat([{ from: 'aimi', k: k }])); }, 650 + Math.min(900, q.length * 12));
  }
  function reset() { clearTimeout(timer.current); busy[1](false); push([{ from: 'aimi', k: 'welcome' }]); }
  useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
  /* a one-time nudge bubble shortly after the first student page loads */
  useEffect(function () {
    if (M || CHAT.greeted || CHAT.open) return;
    var tm = setTimeout(function () { if (!CHAT.open) hello[1](true); }, 1400);
    return function () { clearTimeout(tm); };
  }, []);
  /* open from anywhere: TopNav “Ask Aimi”, in-page buttons */
  useEffect(function () {
    function on(e) { var d = (e && e.detail) || {}; setOpen(true); if (d.ask && CHAT_Q[d.ask]) setTimeout(function () { ask(CHAT_Q[d.ask][lang === 'en' ? 1 : 0], d.ask); }, 120); }
    window.addEventListener('ah-chat', on); return function () { window.removeEventListener('ah-chat', on); };
  });
  useEffect(function () { if (open && inRef.current) inRef.current.focus({ preventScroll: true }); }, [open]);
  useEffect(function () { var el = logRef.current; if (el) el.scrollTop = el.scrollHeight; }, [open, msgs[0].length, busy[0]]);
  useEffect(function () {
    if (!open) return;
    function k(e) { if (e.key === 'Escape') { setOpen(false); fabRef.current && fabRef.current.focus(); } }
    document.addEventListener('keydown', k); return function () { document.removeEventListener('keydown', k); };
  }, [open]);
  var showChipsInline = msgs[0].length === 1 && !busy[0];
  return h('div', { className: cx('ah-cb', M && 'ah-cb-m'), 'data-open': open ? 'true' : undefined },
    M && open ? h('div', { className: 'ah-cb-scrim', 'aria-hidden': true, onClick: function () { setOpen(false); } }) : null,
    open ? h('section', { id: id, className: 'ah-cb-panel', role: 'dialog', 'aria-label': t('Trò chuyện với Aimi', 'Chat with Aimi') },
      h('header', { className: 'ah-cb-head' },
        h('span', { className: 'ah-cb-head-av' }, h(Mascot, { state: 'ai', size: 40 })),
        h('div', { className: 'ah-cb-head-t' }, h('b', null, 'Aimi'), h('span', null, h('i', { 'aria-hidden': true }), t('Trợ lý học tập AI · Trực tuyến', 'AI study assistant · Online'))),
        h('button', { type: 'button', className: 'ah-cb-hbtn', onClick: reset, 'aria-label': t('Cuộc trò chuyện mới', 'New conversation'), title: t('Cuộc trò chuyện mới', 'New conversation') }, h(Icon, { name: 'refresh-cw', size: 16 })),
        h('button', { type: 'button', className: 'ah-cb-hbtn', onClick: function () { setOpen(false); fabRef.current && fabRef.current.focus(); }, 'aria-label': t('Thu nhỏ khung chat', 'Minimise chat'), title: t('Thu nhỏ', 'Minimise') }, h(Icon, { name: M ? 'x' : 'chevron-down', size: 18 }))),
      M ? h('span', { className: 'ah-cb-grab', 'aria-hidden': true }) : null,
      h('div', { className: 'ah-cb-log', ref: logRef, 'aria-live': 'polite' },
        h('p', { className: 'ah-cb-day' }, t('Hôm nay', 'Today')),
        msgs[0].map(function (m, i) {
          return m.from === 'me' ? h('div', { key: i, className: 'ah-cb-me' }, m.text)
            : h('div', { key: i, className: 'ah-cb-aimi' }, h('span', { className: 'ah-cb-av' }, h(Mascot, { state: 'ai', size: 26 })), h('div', { className: 'ah-cb-bubble' }, h(ChatBody, { k: m.k, t: t })));
        }),
        showChipsInline ? h('div', { className: 'ah-cb-starters', role: 'group', 'aria-label': t('Câu hỏi gợi ý', 'Suggested questions') }, chips.map(function (k) {
          return h('button', { key: k, type: 'button', className: 'ah-cb-starter', onClick: function () { ask(CHAT_Q[k][lang === 'en' ? 1 : 0], k); } }, h(Icon, { name: 'sparkles', size: 14 }), CHAT_Q[k][lang === 'en' ? 1 : 0]);
        })) : null,
        busy[0] ? h('div', { className: 'ah-cb-aimi', role: 'status' }, h('span', { className: 'ah-cb-av' }, h(Mascot, { state: 'ai', size: 26 })), h('div', { className: 'ah-cb-bubble ah-cb-typing' }, h('span', { className: 'ah-sr' }, t('Aimi đang trả lời', 'Aimi is typing')), h('span', { className: 'ah-dots', 'aria-hidden': true }, h('i'), h('i'), h('i')))) : null),
      !showChipsInline ? h('div', { className: 'ah-cb-chips', role: 'group', 'aria-label': t('Câu hỏi gợi ý', 'Suggested questions') }, chips.map(function (k) {
        return h('button', { key: k, type: 'button', className: 'ah-cb-chip', disabled: busy[0], onClick: function () { ask(CHAT_Q[k][lang === 'en' ? 1 : 0], k); } }, CHAT_Q[k][lang === 'en' ? 1 : 0]);
      })) : null,
      h('form', { className: 'ah-cb-compose', onSubmit: function (e) { e.preventDefault(); ask(draft[0]); } },
        h('textarea', { ref: inRef, rows: 1, value: draft[0], 'aria-label': t('Nhập câu hỏi cho Aimi', 'Type a question for Aimi'), placeholder: t('Hỏi Aimi về bài học, tiến bộ…', 'Ask Aimi about your study…'),
          onChange: function (e) { draft[1](e.target.value); e.target.style.height = 'auto'; e.target.style.height = Math.min(96, e.target.scrollHeight) + 'px'; },
          onKeyDown: function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); ask(draft[0]); } } }),
        h('button', { type: 'submit', className: 'ah-cb-send', disabled: !draft[0].trim() || busy[0], 'aria-label': t('Gửi', 'Send') }, h(Icon, { name: 'send-horizontal', size: 18 }))),
      h('p', { className: 'ah-cb-note' }, t('Aimi là trợ lý AI, có thể nhầm. Hãy kiểm tra lại thông tin quan trọng.', 'Aimi is an AI assistant and can make mistakes. Double-check key details.'))) : null,
    !open && hello[0] ? h('div', { className: 'ah-cb-hello', role: 'status' },
      h('button', { type: 'button', className: 'ah-cb-hello-x', 'aria-label': t('Ẩn lời chào', 'Dismiss'), onClick: function () { CHAT.greeted = true; hello[1](false); } }, h(Icon, { name: 'x', size: 14 })),
      h('p', null, h('b', null, t('Chào Linh!', 'Hi Linh!')), ' ', t('Cần mình tóm tắt tuần học này không?', 'Want a quick summary of this week?')),
      h('button', { type: 'button', className: 'ah-cb-hello-go', onClick: function () { setOpen(true); setTimeout(function () { ask(CHAT_Q.week[lang === 'en' ? 1 : 0], 'week'); }, 120); } }, t('Tóm tắt giúp mình', 'Yes, summarise'), h(Icon, { name: 'arrow-right', size: 14 }))) : null,
    M ? null : h('button', { ref: fabRef, type: 'button', className: 'ah-cb-fab', 'aria-expanded': open, 'aria-controls': open ? id : undefined,
      'aria-label': open ? t('Đóng khung chat Aimi', 'Close Aimi chat') : t('Mở khung chat Aimi', 'Open Aimi chat'), title: 'Aimi', onClick: function () { setOpen(!open); } },
      open ? h(Icon, { name: 'x', size: 24 }) : h(Mascot, { state: 'ai', size: 48 }),
      !open && !CHAT.seen ? h('span', { className: 'ah-cb-badge', 'aria-hidden': true }, '1') : null));
}


/* ---------------- CMS toolkit: toasts, cards, compact tables, confirm ----------------
   notify(title, { tone, description, action:{label,onClick} }) shows a toast from anywhere (AdminShell / AppShell host it). */
function notify(title, o) { o = o || {}; window.dispatchEvent(new CustomEvent('ah-notify', { detail: { title: title, tone: o.tone || 'success', description: o.description, action: o.action } })); }
function ToastHost() {
  var list = useState([]);
  useEffect(function () {
    function on(e) {
      var id = Date.now() + Math.random(); var d = Object.assign({ id: id }, e.detail);
      list[1](function (l) { return l.concat([d]).slice(-3); });
      setTimeout(function () { list[1](function (l) { return l.filter(function (x) { return x.id !== id; }); }); }, d.action ? 6000 : 3600);
    }
    window.addEventListener('ah-notify', on); return function () { window.removeEventListener('ah-notify', on); };
  }, []);
  function drop(id) { list[1](function (l) { return l.filter(function (x) { return x.id !== id; }); }); }
  return h('div', { className: 'ah-toasts', 'aria-live': 'polite' }, list[0].map(function (t) {
    return h(Toast, { key: t.id, tone: t.tone, title: t.title, description: t.description, onClose: function () { drop(t.id); },
      actions: t.action ? [{ label: t.action.label, onClick: function () { t.action.onClick(); drop(t.id); } }] : null });
  }));
}
function CmsCard(p) {
  return h('section', { className: cx('ah-card cm-card', p.flush && 'cm-flush', p.className), style: p.style, 'aria-label': typeof p.title === 'string' ? p.title : undefined },
    p.title || p.actions ? h('div', { className: 'cm-card-head' },
      h('div', { style: { flex: 1, minWidth: 0 } }, p.title ? h('h2', { className: 'cm-card-title' }, p.icon ? h(Icon, { name: p.icon, size: 17 }) : null, p.title, p.count != null ? h('span', { className: 'cm-count ah-num' }, p.count) : null) : null, p.description ? h('p', { className: 'cm-card-desc' }, p.description) : null),
      p.actions || null) : null,
    p.children);
}
/* CmsTable: compact sortable/selectable table with client-side paging.
   columns: [{ key, label, width, align, sort:true, render(row) }]; rows need .id */
function CmsTable(p) {
  var cols = p.columns || []; var rows = p.rows || []; var size = p.pageSize || 10;
  var sort = useState(p.defaultSort || null); var page = useState(1);
  var sel = useControlled(p.selected, [], p.onSelect);
  var sorted = rows.slice(); if (sort[0]) { var k = sort[0].key, d = sort[0].dir === 'asc' ? 1 : -1; sorted.sort(function (a, b) { var x = a[k], y = b[k]; return (x > y ? 1 : x < y ? -1 : 0) * d; }); }
  var pages = Math.max(1, Math.ceil(sorted.length / size)); var cur = Math.min(page[0], pages);
  useEffect(function () { page[1](1); }, [rows.length]);
  var view = sorted.slice((cur - 1) * size, cur * size);
  var allOn = view.length && view.every(function (r) { return sel[0].indexOf(r.id) >= 0; });
  function toggle(id) { var s = sel[0].slice(); var i = s.indexOf(id); if (i >= 0) s.splice(i, 1); else s.push(id); sel[1](s); }
  var total = p.total != null ? p.total : rows.length; var en = useLang().lang === 'en';
  return h('div', { className: 'cm-table-wrap' },
    p.selectable && sel[0].length ? h('div', { className: 'cm-bulk', role: 'region', 'aria-label': tr('Bulk actions') },
      h('b', null, sel[0].length + (en ? ' selected' : ' đã chọn')), h('span', { style: { flex: 1 } }),
      (p.bulkActions || []).map(function (a) { return h(Button, { key: a.label, size: 'sm', variant: a.danger ? 'danger' : 'inverse', icon: a.icon, onClick: function () { a.onClick(sel[0].slice()); sel[1]([]); } }, a.label); }),
      h(Button, { size: 'sm', variant: 'ghost', style: { color: '#fff' }, onClick: function () { sel[1]([]); } }, en ? 'Clear' : 'Bỏ chọn')) : null,
    h('div', { className: 'cm-scroll' }, h('table', { className: 'cm-table', 'aria-label': p.label },
      h('thead', null, h('tr', null,
        p.selectable ? h('th', { className: 'cm-sel' }, h(Checkbox, { 'aria-label': tr('Select all rows'), checked: !!allOn, indeterminate: !allOn && view.some(function (r) { return sel[0].indexOf(r.id) >= 0; }), onChange: function () { var ids = view.map(function (r) { return r.id; }); sel[1](allOn ? sel[0].filter(function (x) { return ids.indexOf(x) < 0; }) : Array.from(new Set(sel[0].concat(ids)))); } })) : null,
        cols.map(function (c) { var s = sort[0] && sort[0].key === c.key ? sort[0].dir : null;
          return h('th', { key: c.key, style: { width: c.width, textAlign: c.align }, 'aria-sort': s ? (s === 'asc' ? 'ascending' : 'descending') : undefined },
            c.sort ? h('button', { type: 'button', className: 'cm-sort', onClick: function () { sort[1]({ key: c.key, dir: s === 'asc' ? 'desc' : 'asc' }); } }, c.label, h(Icon, { name: s === 'asc' ? 'chevron-up' : 'chevron-down', size: 13, style: { opacity: s ? 1 : .35 } })) : c.label); }))),
      h('tbody', null, !view.length ? h('tr', null, h('td', { colSpan: cols.length + (p.selectable ? 1 : 0), className: 'cm-empty-cell' }, p.empty || h(EmptyState, { compact: true, title: tr('No results'), description: tr('Try clearing a filter or searching another term.') })))
        : view.map(function (r) { var on = sel[0].indexOf(r.id) >= 0;
          return h('tr', { key: r.id, 'aria-selected': p.selectable ? on : undefined, 'data-active': p.activeId === r.id ? 'true' : undefined, 'data-click': p.onRowClick ? 'true' : undefined,
            onClick: p.onRowClick ? function (e) { if (e.target.closest('button,a,input,label,select,textarea')) return; p.onRowClick(r); } : undefined },
            p.selectable ? h('td', { className: 'cm-sel' }, h(Checkbox, { 'aria-label': tr('Select row ') + r.id, checked: on, onChange: function () { toggle(r.id); } })) : null,
            cols.map(function (c) { return h('td', { key: c.key, style: { textAlign: c.align } }, c.render ? c.render(r) : r[c.key]); })); })))),
    p.footer !== false ? h('div', { className: 'cm-foot' },
      h('span', { className: 'ah-num' }, view.length ? ((cur - 1) * size + 1) + '–' + ((cur - 1) * size + view.length) + (en ? ' of ' : ' trên ') + total.toLocaleString('vi-VN') : (en ? '0 results' : '0 kết quả')),
      pages > 1 ? h(Pagination, { page: cur, onChange: page[1], totalPages: pages }) : null) : null);
}
function ConfirmDialog(p) {
  var en = useLang().lang === 'en';
  return h(Modal, { open: p.open, onClose: p.onClose, tone: 'danger', icon: p.icon || 'trash-2', title: p.title, description: p.description,
    footer: [h(Button, { key: 'c', variant: 'secondary', onClick: p.onClose }, en ? 'Cancel' : 'Huỷ'), h(Button, { key: 'o', variant: 'danger', onClick: function () { p.onConfirm(); p.onClose(); } }, p.confirmLabel || (en ? 'Delete' : 'Xoá'))] });
}
/* SearchBox: compact search input used in CMS toolbars */
function SearchBox(p) {
  var en = useLang().lang === 'en';
  return h('label', { className: 'cm-search' }, h(Icon, { name: 'search', size: 16 }), h('input', { type: 'search', value: p.value, placeholder: p.placeholder, 'aria-label': p.placeholder, onChange: function (e) { p.onChange(e.target.value); } }),
    p.value ? h('button', { type: 'button', 'aria-label': en ? 'Clear search' : 'Xoá tìm kiếm', onClick: function () { p.onChange(''); } }, h(Icon, { name: 'x', size: 14 })) : null);
}
/* FilterSelect: compact native select; options [[value,label]] */
function FilterSelect(p) {
  return h('label', { className: 'cm-filter', 'data-on': p.value && p.value !== p.def ? 'true' : undefined }, h('span', { className: 'ah-sr' }, p.label),
    h('select', { value: p.value, 'aria-label': p.label, onChange: function (e) { p.onChange(e.target.value); } }, p.options.map(function (o) { return h('option', { key: o[0], value: o[0] }, o[1]); })),
    h(Icon, { name: 'chevron-down', size: 14 }));
}
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }


var Aimhigh = {
  Icon: Icon, Mascot: Mascot, Logo: Logo, LogoMark: LogoMark, StarMark: StarMark, ProgressPath: ProgressPath, Egg: Egg, EggField: EggField, HeroMascotBadge: HeroMascotBadge, HeroSkillCluster: HeroSkillCluster, PracticeCard: PracticeCard, Discussion: Discussion,
  Button: Button, IconButton: IconButton,
  Input: Input, SearchField: SearchField, Select: Select, MultiSelect: MultiSelect, Checkbox: Checkbox, Radio: Radio, RadioGroup: RadioGroup,
  Tabs: Tabs, Breadcrumb: Breadcrumb, Pagination: Pagination, Dropdown: Dropdown, TopNav: TopNav, BottomNav: BottomNav,
  Badge: Badge, SkillBadge: SkillBadge, StatusPill: StatusPill, Tooltip: Tooltip, Popover: Popover, Toast: Toast, Progress: Progress, ProgressRing: ProgressRing,
  Skeleton: Skeleton, SkeletonCard: SkeletonCard, AutosaveIndicator: AutosaveIndicator, EmptyState: EmptyState, Modal: Modal, Drawer: Drawer,
  TestBar: TestBar, Timer: Timer, QuestionNav: QuestionNav, AudioPlayer: AudioPlayer, Recorder: Recorder, SelectionToolbar: SelectionToolbar, LookupPopover: LookupPopover, ModeCard: ModeCard,
  SkillCard: SkillCard, TestCard: TestCard, Difficulty: Difficulty, VocabSetCard: VocabSetCard, Flashcard: Flashcard, StreakCard: StreakCard, Heatmap: Heatmap, StatTile: StatTile, GoalCard: GoalCard,
  ResultCard: ResultCard, FeedbackPanel: FeedbackPanel, AskAimi: AskAimi, AimiChat: AimiChat,
  notify: notify, ToastHost: ToastHost, CmsCard: CmsCard, CmsTable: CmsTable, ConfirmDialog: ConfirmDialog, SearchBox: SearchBox, FilterSelect: FilterSelect, norm: norm,
  ArticleCard: ArticleCard, CoverArt: CoverArt, ChartContainer: ChartContainer, LineChart: LineChart, BarChart: BarChart, DataTable: DataTable, RichTextEditor: RichTextEditor, WritingEditor: WritingEditor,
  AvatarFrame: AvatarFrame, TierBadge: TierBadge, Leaderboard: Leaderboard, LeagueCard: LeagueCard, GameCard: GameCard, GameArt: GameArt, TIERS: TIERS,
  BlogMega: BlogMega, PageHeader: PageHeader, AppShell: AppShell, AdminShell: AdminShell,
  LangProvider: LangProvider, useLang: useLang, useT: useT, T: T, tx: tx, tr: tr, LangSwitch: LangSwitch,
  fmtTime: fmtTime
};
window.Aimhigh = Object.assign(window.Aimhigh || {}, Aimhigh);

/* ================= Exam engine — computer-delivered IELTS layout =================
   ExamProvider (answers, review flags, current question) · SplitPane (drag / keyboard resize)
   ExamPassage (highlight, notes, word lookup on selected text) · QuestionGroup (every IELTS question type)
   PartNav (footer palette) · ExamHeader (Exam Simulation) · PracticeHeader + ToolRail (Practice Mode)
   ReadingTest · ListeningTest · WritingTest assemble them into full screens. */
function useL() { var lang = useLang().lang; return function (vi, en) { return lang === 'en' ? en : vi; }; }
function md(s) { var parts = String(s).split(/\*\*(.+?)\*\*/); return parts.length === 1 ? s : parts.map(function (x, i) { return i % 2 ? h('b', { key: i }, x) : x; }); }
function normAns(s) { return String(s == null ? '' : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').replace(/^the /, '').trim(); }
function examIndex(groups) { var m = {}; groups.forEach(function (g) { for (var n = g.from; n <= g.to; n++) m[n] = g; }); return m; }
function keyOf(g, n) {
  if (!g) return '';
  if (g.type === 'mcq-multi') return (g.key || []).join(', ');
  var it = (g.items || []).filter(function (i) { return i.n === n; })[0];
  if (it && it.a != null) return it.a;
  return g.key ? g.key[n] : '';
}
function isAnswered(g, ans, n) {
  if (!g) return false;
  if (g.type === 'mcq-multi') { var v = ans[g.from] || []; return v.length > n - g.from; }
  var a = ans[n]; return a != null && String(a).trim() !== '';
}
function isCorrect(g, ans, n) {
  if (!g) return false;
  if (g.type === 'mcq-multi') { var v = ans[g.from] || []; var hits = v.filter(function (x) { return (g.key || []).indexOf(x) >= 0; }).length; return hits > n - g.from; }
  var a = normAns(ans[n]); if (!a) return false;
  return String(keyOf(g, n)).split('|').some(function (alt) { return normAns(alt) === a; });
}
function scoreExam(groups, ans) {
  var c = 0, t = 0, by = {};
  groups.forEach(function (g) { for (var n = g.from; n <= g.to; n++) { t++; var ok = isCorrect(g, ans, n); if (ok) c++; var k = g.label || g.type; by[k] = by[k] || { correct: 0, total: 0 }; by[k].total++; if (ok) by[k].correct++; } });
  return { correct: c, total: t, byType: by };
}
function focusQ(n) {
  setTimeout(function () {
    var els = document.querySelectorAll('[data-q="' + n + '"]'); if (!els.length) els = document.querySelectorAll('[data-qs~="' + n + '"]');
    Array.prototype.forEach.call(els, function (el) { try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); } });
    var el = document.getElementById('q-' + n) || els[0]; if (!el) return;
    var f = el.matches('input,button,select,textarea') ? el : el.querySelector('input:not([disabled]),button,select,textarea');
    if (f) { try { f.focus({ preventScroll: true }); } catch (e) { } }
  }, 40);
}

var ExamCtx = R.createContext(null);
function useExam() { return R.useContext(ExamCtx); }
function ExamProvider(p) {
  var groups = p.groups || []; var uid = useId();
  var idx = R.useMemo(function () { return examIndex(groups); }, [groups]);
  var ans = useState(p.defaultAnswers || {}); var flags = useState(p.defaultFlags || {});
  var cur = useState(p.defaultCurrent || (groups[0] ? groups[0].from : 1)); var pick = useState(null);
  var api = {
    uid: uid, groups: groups, idx: idx, ans: ans[0], flags: flags[0], cur: cur[0], pick: pick[0], review: !!p.review, mode: p.mode || 'practice',
    set: function (n, v) { ans[1](function (o) { var c = Object.assign({}, o); c[n] = v; return c; }); if (p.onAnswer) p.onAnswer(n, v); },
    flag: function (n) { flags[1](function (o) { var c = Object.assign({}, o); if (c[n]) delete c[n]; else c[n] = true; return c; }); },
    setCur: cur[1], go: function (n) { cur[1](n); focusQ(n); }, setPick: pick[1],
    answered: function (n) { return isAnswered(idx[n], ans[0], n); }, correct: function (n) { return isCorrect(idx[n], ans[0], n); },
    count: function (from, to) { var c = 0; for (var n = from; n <= to; n++) if (isAnswered(idx[n], ans[0], n)) c++; return c; },
    score: function () { return scoreExam(groups, ans[0]); }
  };
  return h(ExamCtx.Provider, { value: api }, p.children);
}

/* ---------- SplitPane: two scrolling panes with a draggable divider (pointer + keyboard), tabs on narrow screens ---------- */
function SplitPane(p) {
  var L = useL(); var def = p.defaultSplit || 50; var sp = useControlled(p.split, def, p.onSplit);
  var ref = useRef(null); var drag = useState(false); var tab = useControlled(p.tab, p.defaultTab || 'a', p.onTab);
  var min = p.min || 25, max = p.max || 75;
  function clamp(v) { return Math.max(min, Math.min(max, Math.round(v * 10) / 10)); }
  function start(e) {
    if (e.button != null && e.button !== 0) return; e.preventDefault();
    var box = ref.current.getBoundingClientRect(); drag[1](true);
    function move(ev) { sp[1](clamp((ev.clientX - box.left) / box.width * 100)); }
    function end() { drag[1](false); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  }
  function key(e) {
    var v = sp[0], k = e.key;
    if (k === 'ArrowLeft') v -= 2; else if (k === 'ArrowRight') v += 2; else if (k === 'Home') v = min; else if (k === 'End') v = max; else if (k === 'Enter') v = def; else return;
    e.preventDefault(); sp[1](clamp(v));
  }
  var la = p.labels || [L('Bài đọc', 'Passage'), L('Câu hỏi', 'Questions')];
  return h('div', { ref: ref, className: cx('ah-split', drag[0] && 'is-dragging', p.className), 'data-tab': tab[0], style: { '--split': sp[0] + '%' } },
    h('div', { className: 'ah-split-tabs', role: 'tablist', 'aria-label': L('Chọn khung', 'Choose a pane') }, [['a', la[0]], ['b', la[1]]].map(function (o) {
      return h('button', { key: o[0], type: 'button', role: 'tab', 'aria-selected': tab[0] === o[0], onClick: function () { tab[1](o[0]); } }, o[1]);
    })),
    h('div', { className: 'ah-split-pane ah-split-a', role: 'region', 'aria-label': la[0], ref: p.refA }, p.a),
    h('div', { className: 'ah-split-handle', role: 'separator', tabIndex: 0, 'aria-orientation': 'vertical', 'aria-label': L('Đổi độ rộng hai khung', 'Resize the two panes'),
      'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': Math.round(sp[0]), 'aria-valuetext': Math.round(sp[0]) + '% – ' + Math.round(100 - sp[0]) + '%',
      title: L('Kéo để đổi độ rộng · nháy đúp để về mặc định', 'Drag to resize · double-click to reset'), onPointerDown: start, onKeyDown: key, onDoubleClick: function () { sp[1](def); } },
      h('span', { className: 'ah-split-grip', 'aria-hidden': true }, h(Icon, { name: 'move-horizontal', size: 16 }))),
    h('div', { className: 'ah-split-pane ah-split-b', role: 'region', 'aria-label': la[1], ref: p.refB }, p.b));
}

/* ---------- ExamPassage: passage with data-driven highlights and notes ---------- */
function rangesIn(root, sel) {
  if (!root || !sel || !sel.rangeCount || sel.isCollapsed) return [];
  var r = sel.getRangeAt(0); if (!root.contains(r.commonAncestorContainer)) return [];
  var out = [];
  Array.prototype.forEach.call(root.querySelectorAll('.ex-ptext'), function (sp) {
    if (!r.intersectsNode(sp)) return;
    var pi = +sp.getAttribute('data-pi'); var len = sp.textContent.length;
    function off(node, o) { var rr = document.createRange(); rr.setStart(sp, 0); rr.setEnd(node, o); return rr.toString().length; }
    var s = sp.contains(r.startContainer) ? off(r.startContainer, r.startOffset) : 0;
    var e = sp.contains(r.endContainer) ? off(r.endContainer, r.endOffset) : len;
    if (e > s) out.push({ pi: pi, s: s, e: e });
  });
  return out;
}
function segs(text, rs) {
  if (!rs.length) return text;
  var cuts = [0, text.length]; rs.forEach(function (r) { cuts.push(Math.max(0, Math.min(text.length, r.s)), Math.max(0, Math.min(text.length, r.e))); });
  cuts = cuts.filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
  var out = [];
  for (var i = 0; i < cuts.length - 1; i++) {
    var a = cuts[i], b = cuts[i + 1]; if (b <= a) continue;
    var cov = rs.filter(function (r) { return r.s <= a && r.e >= b; });
    var hl = cov.some(function (r) { return r.k === 'hl'; }); var nt = cov.filter(function (r) { return r.k === 'note'; })[0];
    out.push(hl || nt ? h('mark', { key: a, className: cx('ex-mk', hl && 'ex-hl', nt && 'ex-nt'), 'data-s': a, 'data-note': nt ? nt.id : undefined }, text.slice(a, b)) : text.slice(a, b));
  }
  return out;
}
function ExamPassage(p) {
  var L = useL(); var box = useRef(null); var tb = useState(null); var draft = useState('');
  var marks = useControlled(p.marks, p.defaultMarks || [], p.onMarks); var M = marks[0];
  var allow = p.tools || ['highlight', 'note'];
  function add(rs, k, extra) { marks[1](M.concat(rs.map(function (r) { return Object.assign({ pi: r.pi, s: r.s, e: r.e, k: k }, extra || {}); }))); }
  function clearSel() { try { window.getSelection().removeAllRanges(); } catch (e) { } }
  function act(kind, st) {
    st = st || tb[0]; if (!st) return;
    if (kind === 'highlight') { add(st.ranges, 'hl'); clearSel(); tb[1](null); }
    else if (kind === 'note') { draft[1](''); tb[1](Object.assign({}, st, { mode: 'note' })); }
    else if (kind === 'lookup') { if (p.onLookup) p.onLookup({ word: st.text.trim(), x: st.x, y: st.y + (st.h || 20) + 8 }); clearSel(); tb[1](null); }
  }
  function onUp(e) {
    if (e.target.closest && e.target.closest('.ex-slot, .ex-seltool, button, input')) return;
    setTimeout(function () {
      var sel = window.getSelection(); var rs = rangesIn(box.current, sel); if (!rs.length) return;
      var rc = sel.getRangeAt(0).getBoundingClientRect();
      var st = { mode: 'sel', x: rc.left + rc.width / 2, y: rc.top, h: rc.height, ranges: rs, text: sel.toString() };
      if (p.tool && allow.indexOf(p.tool) >= 0) act(p.tool, st); else tb[1](st);
    }, 0);
  }
  function onClick(e) {
    var m = e.target.closest && e.target.closest('mark.ex-mk'); if (!m) return;
    var sel = window.getSelection(); if (sel && !sel.isCollapsed) return;
    var pt = m.closest('.ex-ptext'); var rc = m.getBoundingClientRect();
    tb[1]({ mode: 'mark', x: rc.left + rc.width / 2, y: rc.top, h: rc.height, pi: +pt.getAttribute('data-pi'), s: +m.getAttribute('data-s'), hl: m.classList.contains('ex-hl'), note: m.getAttribute('data-note') });
  }
  function unmark(kind) {
    var st = tb[0];
    if (kind === 'hl') marks[1](M.filter(function (r) { return !(r.k === 'hl' && r.pi === st.pi && r.s <= st.s && r.e > st.s); }));
    else marks[1](M.filter(function (r) { return r.id !== st.note; }));
    tb[1](null);
  }
  function saveNote() {
    var st = tb[0]; var id = 'n' + Date.now();
    add(st.ranges, 'note', { id: id, text: draft[0].trim(), quote: st.text.trim().slice(0, 140) }); clearSel(); tb[1](null);
  }
  useEffect(function () {
    if (!tb[0] || tb[0].mode === 'note') return;
    function close(e) { if (e.type === 'keydown' && e.key !== 'Escape') return; if (e.target && e.target.closest && e.target.closest('.ex-seltool')) return; tb[1](null); }
    var opened = Date.now();
    function onScroll(e) { if (Date.now() - opened < 400) return; if (e.target && e.target.closest && e.target.closest('.ex-seltool')) return; tb[1](null); }
    document.addEventListener('mousedown', close); document.addEventListener('keydown', close); document.addEventListener('scroll', onScroll, true);
    return function () { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close); document.removeEventListener('scroll', onScroll, true); };
  }, [tb[0]]);
  useEffect(function () {
    if (!p.shortcuts) return;
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target; if (t && (t.closest('input,textarea,select,[contenteditable="true"]'))) return;
      var map = { h: 'highlight', n: 'note', t: 'lookup' }; var k = map[(e.key || '').toLowerCase()]; if (!k || allow.indexOf(k) < 0) return;
      var sel = window.getSelection(); var rs = rangesIn(box.current, sel);
      e.preventDefault();
      if (rs.length) { var rc = sel.getRangeAt(0).getBoundingClientRect(); act(k, { mode: 'sel', x: rc.left + rc.width / 2, y: rc.top, h: rc.height, ranges: rs, text: sel.toString() }); }
      else if (p.onTool) p.onTool(p.tool === k ? null : k);
    }
    document.addEventListener('keydown', onKey); return function () { document.removeEventListener('keydown', onKey); };
  }, [p.shortcuts, p.tool, M]);
  var st = tb[0]; var bar = null;
  if (st) {
    var pos = { left: Math.max(12, Math.min(window.innerWidth - 12, st.x)), top: st.mode === 'note' ? st.y + (st.h || 20) + 10 : Math.max(8, st.y - 50) };
    var noteObj = st.note ? M.filter(function (r) { return r.id === st.note; })[0] : null;
    var defs = { highlight: ['highlighter', L('Tô sáng', 'Highlight'), 'H'], note: ['sticky-note', L('Ghi chú', 'Note'), 'N'], lookup: ['languages', L('Tra từ', 'Look up'), 'T'] };
    var inner;
    if (st.mode === 'sel') inner = allow.map(function (k) { return h('button', { key: k, type: 'button', onClick: function () { act(k); } }, k === 'highlight' ? h('span', { className: 'ah-sw', 'aria-hidden': true }) : h(Icon, { name: defs[k][0], size: 16 }), defs[k][1], h('kbd', null, defs[k][2])); });
    else if (st.mode === 'mark') inner = [
      noteObj ? h('span', { key: 'q', className: 'ex-seltool-note' }, h(Icon, { name: 'sticky-note', size: 15 }), noteObj.text || L('(chưa có nội dung)', '(empty note)')) : null,
      st.hl ? h('button', { key: 'u', type: 'button', onClick: function () { unmark('hl'); } }, h(Icon, { name: 'eraser', size: 16 }), L('Bỏ tô', 'Remove highlight')) : null,
      noteObj ? h('button', { key: 'd', type: 'button', onClick: function () { unmark('note'); } }, h(Icon, { name: 'trash', size: 16 }), L('Xoá ghi chú', 'Delete note')) : null];
    else inner = h('div', { className: 'ex-notebox' }, h('label', { className: 'ex-notebox-q' }, '“' + st.text.trim().slice(0, 80) + (st.text.trim().length > 80 ? '…' : '') + '”'),
      h('textarea', { autoFocus: true, rows: 3, value: draft[0], placeholder: L('Ghi chú của bạn…', 'Your note…'), 'aria-label': L('Nội dung ghi chú', 'Note text'), onChange: function (e) { draft[1](e.target.value); }, onKeyDown: function (e) { if (e.key === 'Escape') tb[1](null); if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) saveNote(); } }),
      h('div', { className: 'ex-notebox-a' }, h(Button, { size: 'sm', variant: 'ghost', onClick: function () { tb[1](null); } }, L('Huỷ', 'Cancel')), h(Button, { size: 'sm', onClick: saveNote }, L('Lưu ghi chú', 'Save note'))));
    bar = h('div', { className: cx('ex-seltool', st.mode === 'note' && 'is-note'), role: st.mode === 'note' ? 'dialog' : 'toolbar', 'aria-label': L('Công cụ cho đoạn đã chọn', 'Tools for the selected text'), style: pos }, inner);
  }
  return h('article', { ref: box, className: 'ex-passage', 'data-tool': p.tool || undefined, onMouseUp: onUp, onClick: onClick },
    p.intro ? h('p', { className: 'ex-pintro' }, md(p.intro)) : null,
    p.title ? h('h2', { className: 'ex-ptitle' }, p.title) : null,
    p.subtitle ? h('p', { className: 'ex-psub' }, p.subtitle) : null,
    (p.paras || []).map(function (pa, i) {
      return h('div', { key: i, className: 'ex-para', 'data-para': pa.label || undefined },
        p.slots && pa.label && p.slots[pa.label] ? h('div', { className: 'ex-pslot' }, p.slots[pa.label]) : null,
        h('p', null, pa.label ? h('b', { className: 'ex-plabel' }, pa.label + ' ') : null, h('span', { className: 'ex-ptext', 'data-pi': i }, segs(pa.text, M.filter(function (r) { return r.pi === i; })))));
    }),
    p.after || null, bar);
}

/* ---------- Questions ---------- */
function QNum(p) { var x = useExam(); return h('span', { className: cx('ex-num', x && x.flags[p.n] && 'is-flag', x && x.cur === p.n && 'is-cur'), 'aria-hidden': true }, p.label || p.n); }
function FlagBtn(p) {
  var x = useExam(); var L = useL(); if (!x || x.review) return null; var on = !!x.flags[p.n];
  return h('button', { type: 'button', className: 'ex-flag', 'aria-pressed': on, 'aria-label': (on ? L('Bỏ đánh dấu câu ', 'Unmark question ') : L('Đánh dấu xem lại câu ', 'Mark for review: question ')) + p.n, title: L('Đánh dấu xem lại', 'Mark for review'), onClick: function () { x.flag(p.n); } }, h(Icon, { name: 'flag', size: 14 }));
}
function KeyNote(p) { var x = useExam(); if (!x.review || x.correct(p.n)) return null; return h('span', { className: 'ex-key' }, h(Icon, { name: 'check', size: 13 }), String(keyOf(x.idx[p.n], p.n)).split('|')[0]); }
function ChoiceQ(p) {
  var x = useExam(); var v = x.ans[p.n]; var key = keyOf(x.idx[p.n], p.n);
  return h('fieldset', { className: 'ex-q', id: 'q-' + p.n, 'data-q': p.n, onFocus: function () { x.setCur(p.n); } },
    h('legend', { className: 'ex-qt' }, h(QNum, { n: p.n }), h('span', { className: 'ex-qtext' }, md(p.text)), h(FlagBtn, { n: p.n })),
    h('div', { className: cx('ex-opts', p.inline && 'ex-opts-row') }, p.opts.map(function (o) {
      var on = v === o[0]; var st = x.review ? (normAns(o[0]) === normAns(key) ? 'ok' : on ? 'no' : null) : null;
      return h('label', { key: o[0], className: 'ex-opt', 'data-on': on || undefined, 'data-st': st },
        h('input', { type: 'radio', name: x.uid + '-q' + p.n, value: o[0], checked: on, disabled: x.review, onChange: function () { x.set(p.n, o[0]); x.setCur(p.n); } }),
        p.letters ? h('b', { className: 'ex-let' }, o[0]) : null, h('span', null, o[1] || o[0]));
    })));
}
function MultiQ(p) {
  var g = p.g; var x = useExam(); var L = useL(); var v = x.ans[g.from] || []; var max = g.to - g.from + 1; var qs = []; for (var n = g.from; n <= g.to; n++) qs.push(n);
  return h('fieldset', { className: 'ex-q', id: 'q-' + g.from, 'data-qs': qs.join(' '), onFocus: function () { x.setCur(g.from); } },
    h('legend', { className: 'ex-qt' }, h(QNum, { n: g.from, label: g.from + '–' + g.to }), h('span', { className: 'ex-qtext' }, md(g.text)), h(FlagBtn, { n: g.from })),
    h('p', { className: 'ex-pick' }, L('Đã chọn ', 'Selected ') + v.length + '/' + max),
    h('div', { className: 'ex-opts' }, g.opts.map(function (o) {
      var on = v.indexOf(o[0]) >= 0; var dis = x.review || (!on && v.length >= max); var st = x.review ? ((g.key || []).indexOf(o[0]) >= 0 ? 'ok' : on ? 'no' : null) : null;
      return h('label', { key: o[0], className: 'ex-opt', 'data-on': on || undefined, 'data-st': st, 'data-dis': dis && !x.review ? 'true' : undefined },
        h('input', { type: 'checkbox', checked: on, disabled: dis, onChange: function () { x.set(g.from, on ? v.filter(function (k) { return k !== o[0]; }) : v.concat([o[0]]).sort()); x.setCur(g.from + Math.min(max - 1, on ? v.length - 1 : v.length)); } }),
        h('b', { className: 'ex-let' }, o[0]), h('span', null, o[1]));
    })));
}
function OptionList(p) {
  var g = p.g;
  return h('div', { className: 'ex-list', role: 'list', 'aria-label': g.listTitle || 'Options' }, g.listTitle ? h('p', { className: 'ex-list-t' }, g.listTitle) : null,
    g.opts.map(function (o) { return h('div', { key: o[0], role: 'listitem', className: 'ex-list-r' }, h('b', null, o[0]), h('span', null, o[1])); }));
}
function GridQ(p) {
  var g = p.g; var x = useExam(); var L = useL(); var letters = g.letters || g.opts.map(function (o) { return o[0]; });
  return h('div', { className: 'ex-gridwrap' },
    g.opts && g.showList !== false ? h(OptionList, { g: g }) : null,
    h('div', { className: 'ex-gridscroll' }, h('table', { className: 'ex-grid' },
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, h('span', { className: 'ah-sr' }, L('Câu hỏi', 'Question'))), letters.map(function (l) { return h('th', { key: l, scope: 'col' }, l); }))),
      h('tbody', null, g.items.map(function (it) {
        var v = x.ans[it.n]; var key = keyOf(g, it.n);
        return h('tr', { key: it.n, id: 'q-' + it.n, 'data-q': it.n, 'data-on': v ? 'true' : undefined },
          h('th', { scope: 'row' }, h('span', { className: 'ex-rowq' }, h(QNum, { n: it.n }), h('span', null, md(it.text)), h(FlagBtn, { n: it.n }))),
          letters.map(function (l) {
            var on = v === l; var st = x.review ? (l === key ? 'ok' : on ? 'no' : null) : null;
            return h('td', { key: l, 'data-st': st }, h('label', { className: 'ex-cell-r' }, h('input', { type: 'radio', name: x.uid + '-g' + it.n, checked: on, disabled: x.review, 'aria-label': L('Câu ', 'Question ') + it.n + ': ' + l, onChange: function () { x.set(it.n, l); x.setCur(it.n); } }), h('span', { 'aria-hidden': true })));
          }));
      })))));
}
function Chip(p) {
  var g = p.g; var x = useExam(); var used = false;
  if (!g.reuse) for (var n = g.from; n <= g.to; n++) if (x.ans[n] === p.k) used = true;
  var picked = !!(x.pick && x.pick.g === g.id && x.pick.k === p.k);
  return h('button', { type: 'button', className: 'ex-chip', 'data-used': used || undefined, 'aria-pressed': picked, draggable: !x.review, disabled: x.review,
    onDragStart: function (e) { try { e.dataTransfer.setData('text/plain', p.k); e.dataTransfer.effectAllowed = 'move'; } catch (er) { } x.setPick({ g: g.id, k: p.k }); },
    onClick: function () { x.setPick(picked ? null : { g: g.id, k: p.k }); } },
    p.showKey === false ? null : h('b', null, p.k), p.text ? h('span', null, p.text) : null);
}
function Slot(p) {
  var g = p.g; var x = useExam(); var L = useL(); var v = x.ans[p.n]; var over = useState(false);
  var opt = v ? g.opts.filter(function (o) { return o[0] === v; })[0] : null;
  function place(k) {
    if (!k || !g.opts.some(function (o) { return o[0] === k; })) return;
    if (!g.reuse) for (var n = g.from; n <= g.to; n++) if (n !== p.n && x.ans[n] === k) x.set(n, '');
    x.set(p.n, k); x.setPick(null); x.setCur(p.n);
  }
  var st = x.review ? (x.correct(p.n) ? 'ok' : 'no') : null;
  var show = g.slotShow || 'both';
  var label = opt ? (show === 'key' ? opt[0] : show === 'text' ? opt[1] : opt[0] + '  ' + opt[1]) : '';
  return h('span', { className: cx('ex-slot', v && 'is-filled', over[0] && 'is-over', x.pick && x.pick.g === g.id && !v && 'is-ready', p.wide && 'ex-slot-wide', p.inline && 'ex-slot-inline'), 'data-st': st, 'data-q': p.n },
    h('button', { type: 'button', id: p.passage ? undefined : 'q-' + p.n, className: 'ex-slot-btn', draggable: !!v && !x.review, disabled: x.review,
      'aria-label': L('Câu ', 'Question ') + p.n + ': ' + (opt ? label : L('trống — chọn một đáp án rồi bấm vào đây', 'empty — choose an option, then press here')),
      onClick: function () { if (x.pick && x.pick.g === g.id) place(x.pick.k); else x.setCur(p.n); },
      onFocus: function () { x.setCur(p.n); },
      onKeyDown: function (e) { if ((e.key === 'Delete' || e.key === 'Backspace') && v) { e.preventDefault(); x.set(p.n, ''); } },
      onDragStart: function (e) { try { e.dataTransfer.setData('text/plain', v); } catch (er) { } x.setPick({ g: g.id, k: v, from: p.n }); },
      onDragOver: function (e) { if (x.pick && x.pick.g === g.id) { e.preventDefault(); if (!over[0]) over[1](true); } },
      onDragLeave: function () { over[1](false); },
      onDrop: function (e) { e.preventDefault(); over[1](false); var k = ''; try { k = e.dataTransfer.getData('text/plain'); } catch (er) { } place(k || (x.pick && x.pick.k)); } },
      h('b', { className: 'ex-slot-n' }, p.n), opt ? h('span', { className: 'ex-slot-v' }, label) : h('span', { className: 'ex-slot-ph' }, p.placeholder === 'drop' ? L('Kéo heading vào đây', 'Drop a heading here') : p.placeholder || '')),
    v && !x.review ? h('button', { type: 'button', className: 'ex-slot-x', 'aria-label': L('Xoá đáp án câu ', 'Clear question ') + p.n, onClick: function () { x.set(p.n, ''); } }, h(Icon, { name: 'x', size: 12 })) : null,
    p.passage ? null : h(KeyNote, { n: p.n }));
}
function Gap(p) {
  var x = useExam(); var L = useL(); var v = x.ans[p.n] || ''; var st = x.review ? (x.correct(p.n) ? 'ok' : 'no') : null;
  return h('span', { className: 'ex-gapw', 'data-st': st },
    h('input', { className: 'ex-gap', id: 'q-' + p.n, 'data-q': p.n, type: 'text', value: v, placeholder: String(p.n), 'aria-label': L('Câu ', 'Question ') + p.n, spellCheck: false, autoComplete: 'off', autoCapitalize: 'off', disabled: x.review,
      style: p.w ? { width: p.w } : null, onChange: function (e) { x.set(p.n, e.target.value); }, onFocus: function () { x.setCur(p.n); } }),
    h(KeyNote, { n: p.n }));
}
function Fill(p) {
  var parts = String(p.text).split(/\{\{(\d+)\}\}/);
  return parts.map(function (s, i) {
    if (i % 2 === 0) return s ? h(R.Fragment, { key: i }, md(s)) : null;
    var n = +s; return p.g.bank ? h(Slot, { key: i, g: p.g, n: n, inline: true }) : h(Gap, { key: i, n: n, w: p.w || p.g.w });
  });
}
var DEFS = {
  tfng: [['TRUE', 'if the statement agrees with the information'], ['FALSE', 'if the statement contradicts the information'], ['NOT GIVEN', 'if there is no information on this']],
  ynng: [['YES', 'if the statement agrees with the views of the writer'], ['NO', 'if the statement contradicts the views of the writer'], ['NOT GIVEN', 'if it is impossible to say what the writer thinks about this']]
};
function QuestionGroup(p) {
  var g = p.group; var x = useExam(); var L = useL();
  var title = g.title || ('Questions ' + g.from + (g.to > g.from ? '–' + g.to : ''));
  var instr = [].concat(g.instr || []);
  var body;
  var T = g.type;
  if (T === 'tfng' || T === 'ynng') {
    var opts = DEFS[T].map(function (d) { return [d[0]]; });
    body = h('div', { className: 'ex-qs' }, g.items.map(function (it) { return h(ChoiceQ, { key: it.n, n: it.n, text: it.text, opts: opts }); }));
  } else if (T === 'mcq') {
    body = h('div', { className: 'ex-qs' }, g.items.map(function (it) { return h(ChoiceQ, { key: it.n, n: it.n, text: it.text, opts: it.opts, letters: true }); }));
  } else if (T === 'mcq-multi') {
    body = h(MultiQ, { g: g });
  } else if (g.ui === 'grid' || T === 'match-info' || T === 'match-features' || T === 'map') {
    body = h('div', null, g.svg ? h('figure', { className: 'ex-fig', dangerouslySetInnerHTML: { __html: g.svg } }) : null, h(GridQ, { g: g }));
  } else if (T === 'headings' || T === 'endings' || T === 'match-drag') {
    body = h('div', { className: 'ex-drag' },
      h('div', { className: 'ex-list ex-bank', role: 'group', 'aria-label': g.listTitle || 'Options' }, g.listTitle ? h('p', { className: 'ex-list-t' }, g.listTitle) : null,
        h('div', { className: 'ex-chips' + (T === 'headings' || T === 'endings' ? ' ex-chips-col' : '') }, g.opts.map(function (o) { return h(Chip, { key: o[0], g: g, k: o[0], text: o[1] }); }))),
      h('div', { className: 'ex-qs' }, g.items.map(function (it) {
        return h('div', { key: it.n, className: 'ex-dragrow', onFocus: function () { x.setCur(it.n); } },
          h('span', { className: 'ex-dragq' }, T === 'headings' ? 'Paragraph ' + it.para : md(it.text)), h(Slot, { g: g, n: it.n, wide: true }), h(FlagBtn, { n: it.n }));
      })));
  } else if (T === 'summary' || T === 'summary-bank') {
    body = h('div', { className: 'ex-sum' + (g.bank ? ' has-bank' : '') },
      h('div', { className: 'ex-sumbox' }, g.heading ? h('p', { className: 'ex-sumh' }, g.heading) : null, [].concat(g.text).map(function (tx, i) { return h('p', { key: i }, h(Fill, { text: tx, g: g })); })),
      g.bank ? h('div', { className: 'ex-list ex-bank' }, h('p', { className: 'ex-list-t' }, g.listTitle || L('Danh sách từ', 'Word list')), h('div', { className: 'ex-chips' }, g.opts.map(function (o) { return h(Chip, { key: o[0], g: g, k: o[0], text: o[1] }); }))) : null);
  } else if (T === 'sentence') {
    body = h('div', { className: 'ex-lines' }, g.items.map(function (it) { return h('p', { key: it.n, className: 'ex-line' }, h(QNum, { n: it.n }), h('span', null, h(Fill, { text: it.text, g: g })), h(FlagBtn, { n: it.n })); }));
  } else if (T === 'short') {
    body = h('div', { className: 'ex-lines' }, g.items.map(function (it) { return h('div', { key: it.n, className: 'ex-line ex-short' }, h(QNum, { n: it.n }), h('span', { className: 'ex-shortq' }, md(it.text)), h(Gap, { n: it.n, w: g.w || 200 }), h(FlagBtn, { n: it.n })); }));
  } else if (T === 'note' || T === 'form') {
    body = h('div', { className: 'ex-notes' + (T === 'form' ? ' ex-form' : '') }, g.heading ? h('p', { className: 'ex-sumh' }, g.heading) : null,
      (g.lines || []).map(function (ln, i) {
        if (Array.isArray(ln)) return h('div', { key: i, className: 'ex-formrow' }, h('span', { className: 'ex-forml' }, ln[0]), h('span', null, h(Fill, { text: ln[1], g: g })));
        if (typeof ln === 'string') return h('p', { key: i, className: 'ex-nl' }, h(Fill, { text: ln, g: g }));
        return h(ln.h ? 'p' : 'p', { key: i, className: cx('ex-nl', ln.h && 'ex-nh'), style: ln.lvl ? { paddingLeft: ln.lvl * 22 } : null }, ln.b ? h('span', { className: 'ex-bul', 'aria-hidden': true }, ln.b === true ? '•' : ln.b) : null, h(Fill, { text: ln.t, g: g }));
      }));
  } else if (T === 'table') {
    body = h('div', { className: 'ex-tblw' }, g.heading ? h('p', { className: 'ex-sumh' }, g.heading) : null, h('div', { className: 'ex-gridscroll' }, h('table', { className: 'ex-tbl' },
      h('thead', null, h('tr', null, g.cols.map(function (c, i) { return h('th', { key: i, scope: 'col' }, c); }))),
      h('tbody', null, g.rows.map(function (r, i) { return h('tr', { key: i }, r.map(function (c, j) { return h(j === 0 ? 'th' : 'td', { key: j, scope: j === 0 ? 'row' : undefined }, h(Fill, { text: c, g: g, w: 120 })); })); })))));
  } else if (T === 'flow') {
    body = h('div', { className: 'ex-flow' }, g.heading ? h('p', { className: 'ex-sumh' }, g.heading) : null, (g.boxes || []).map(function (b, i) {
      return h(R.Fragment, { key: i }, i ? h('span', { className: 'ex-flow-ar', 'aria-hidden': true }, h(Icon, { name: 'arrow-down', size: 18 })) : null, h('div', { className: 'ex-flow-b' }, h(Fill, { text: b, g: g })));
    }));
  } else if (T === 'diagram') {
    body = h('div', { className: 'ex-diag' }, g.heading ? h('p', { className: 'ex-sumh' }, g.heading) : null,
      h('div', { className: 'ex-diag-art', style: { aspectRatio: g.ratio || '4/3' } }, h('div', { className: 'ex-diag-svg', dangerouslySetInnerHTML: { __html: g.svg } }),
        (g.gaps || []).map(function (gp) { return h('span', { key: gp.n, className: 'ex-diag-gap', style: { left: gp.x + '%', top: gp.y + '%' } }, gp.pre ? h('span', { className: 'ex-diag-pre' }, gp.pre) : null, h(Gap, { n: gp.n, w: gp.w || 110 })); })));
  }
  return h('section', { className: 'ex-group', 'data-type': T, 'aria-labelledby': x.uid + '-gh' + g.id },
    h('h3', { className: 'ex-gh', id: x.uid + '-gh' + g.id }, title),
    instr.length ? h('div', { className: 'ex-instr' }, instr.map(function (s, i) { return h('p', { key: i }, md(s)); })) : null,
    T === 'tfng' || T === 'ynng' ? h('dl', { className: 'ex-defs' }, DEFS[T].map(function (d) { return h(R.Fragment, { key: d[0] }, h('dt', null, d[0]), h('dd', null, d[1])); })) : null,
    g.limit ? h('p', { className: 'ex-limit' }, md(g.limit)) : null,
    body);
}
/* passage drop zones for Matching Headings: { 'A': <Slot/> … } */
function headingSlots(groups) {
  var out = {}; (groups || []).forEach(function (g) { if (g.type !== 'headings') return; g.items.forEach(function (it) { out[it.para] = h(Slot, { g: g, n: it.n, passage: true, wide: true, placeholder: 'drop' }); }); });
  return out;
}

/* ---------- Footer palette ---------- */
function PartNav(p) {
  var x = useExam(); var L = useL(); var exam = p.variant === 'exam'; var parts = p.parts || [];
  var curPart = p.part == null ? Math.max(0, parts.findIndex(function (pt) { return x.cur >= pt.from && x.cur <= pt.to; })) : p.part;
  function cell(n) {
    var a = x.answered(n), cur = x.cur === n, fl = !!x.flags[n]; var st = x.review ? (x.correct(n) ? 'ok' : 'no') : null;
    return h('button', { key: n, type: 'button', className: 'ex-cell', 'data-a': a || undefined, 'data-st': st, 'data-flag': fl || undefined, 'aria-current': cur ? 'true' : undefined,
      'aria-label': L('Câu ', 'Question ') + n + (st ? (st === 'ok' ? L(', đúng', ', correct') : L(', sai', ', incorrect')) : a ? L(', đã trả lời', ', answered') : L(', chưa trả lời', ', not answered')) + (fl ? L(', đánh dấu xem lại', ', marked for review') : ''),
      onClick: function () { x.go(n); } }, n);
  }
  function nums(pt) { var o = []; for (var n = pt.from; n <= pt.to; n++) o.push(cell(n)); return o; }
  var counts = p.counts; /* optional custom counters, e.g. word counts in Writing */
  if (exam) return h('footer', { className: 'ex-foot ex-foot-exam' },
    h('nav', { className: 'ex-parts', 'aria-label': L('Các phần của bài thi', 'Test parts') }, parts.map(function (pt, i) {
      var on = i === curPart; var done = counts ? counts[i] : L('đã làm ' + x.count(pt.from, pt.to) + '/' + (pt.to - pt.from + 1), x.count(pt.from, pt.to) + ' of ' + (pt.to - pt.from + 1));
      return h('div', { key: pt.id || i, className: 'ex-part', 'data-on': on || undefined },
        h('button', { type: 'button', className: 'ex-part-l', 'aria-current': on ? 'step' : undefined, onClick: function () { if (p.onPart) p.onPart(i); else x.go(pt.from); } }, h('b', null, pt.label), on && !counts ? null : h('span', null, done)),
        on && !counts ? h('div', { className: 'ex-cells', role: 'group', 'aria-label': pt.label }, nums(pt)) : null);
    })),
    p.onSubmit ? h('button', { type: 'button', className: 'ex-submit', 'aria-label': p.submitLabel || L('Nộp bài', 'Submit'), title: p.submitLabel || L('Nộp bài', 'Submit'), onClick: p.onSubmit }, h(Icon, { name: 'check', size: 22 })) : null);
  return h('footer', { className: 'ex-foot ex-foot-prac' },
    parts.length > 1 ? h('div', { className: 'ex-ptabs', role: 'tablist', 'aria-label': L('Phần', 'Parts') }, parts.map(function (pt, i) {
      return h('button', { key: pt.id || i, type: 'button', role: 'tab', 'aria-selected': i === curPart, onClick: function () { if (p.onPart) p.onPart(i); else x.go(pt.from); } }, pt.label, h('small', null, counts ? counts[i] : x.count(pt.from, pt.to) + '/' + (pt.to - pt.from + 1)));
    })) : null,
    !counts && parts[curPart] ? h('div', { className: 'ex-cells ex-cells-box', role: 'group', 'aria-label': L('Câu hỏi', 'Questions') }, nums(parts[curPart])) : null,
    h('span', { style: { flex: 1 } }),
    p.extra || null,
    p.onSubmit ? h(Button, { className: 'ex-done', variant: p.submitVariant || 'primary', icon: 'check', onClick: p.onSubmit }, p.submitLabel || L('Hoàn thành', 'Finish')) : null);
}

/* ---------- Clock: counts down (Exam Simulation) or up (Practice) without re-rendering the test ---------- */
function ExamClock(p) {
  var L = useL(); var up = p.dir === 'up'; var s = useState(p.seconds || 0);
  useEffect(function () { s[1](p.seconds || 0); }, [p.seconds]);
  useEffect(function () {
    if (!p.running) return;
    var t = setInterval(function () { s[1](function (v) { var n = up ? v + 1 : Math.max(0, v - 1); if (!up && n === 0 && p.onEnd) setTimeout(p.onEnd, 0); return n; }); }, 1000);
    return function () { clearInterval(t); };
  }, [p.running]);
  var v = s[0];
  if (up) {
    var hh = Math.floor(v / 3600), mm = Math.floor(v % 3600 / 60), ss = v % 60;
    return h('span', { className: 'ex-clock-up', role: 'timer', 'aria-label': L('Thời gian đã làm ', 'Time spent ') + fmtTime(v) }, h(Icon, { name: 'timer', size: 16 }), h('span', { className: 'ah-num' }, pad(hh) + ':' + pad(mm) + ':' + pad(ss)));
  }
  var low = v <= 600; var mins = Math.ceil(v / 60);
  var txt = low ? fmtTime(v) + ' ' + L('còn lại', 'left') : L('Còn ' + mins + ' phút', mins + ' minutes remaining');
  return h('span', { className: cx('ex-clock', low && 'is-low', v <= 60 && 'is-crit'), role: 'timer', 'aria-label': L('Thời gian còn lại ', 'Time remaining ') + fmtTime(v) }, p.hidden ? L('Đã ẩn giờ', 'Timer hidden') : txt,
    h('span', { className: 'ah-sr', 'aria-live': 'polite' }, v === 600 ? L('Còn 10 phút', '10 minutes remaining') : v === 300 ? L('Còn 5 phút', '5 minutes remaining') : v === 60 ? L('Còn 1 phút', '1 minute remaining') : ''));
}

/* ---------- Settings panel (text size, colours, timer) ---------- */
function ExamSettings(p) {
  var L = useL();
  function seg(label, val, opts, on) { return h('div', { className: 'ex-set-row' }, h('span', { className: 'ex-set-l' }, label), h('div', { className: 'ex-seg', role: 'radiogroup', 'aria-label': label }, opts.map(function (o) { return h('button', { key: o[0], type: 'button', role: 'radio', 'aria-checked': val === o[0], onClick: function () { on(o[0]); } }, o[1]); }))); }
  return h('div', { className: 'ex-set' },
    seg(L('Cỡ chữ', 'Text size'), p.fs, [['sm', h('span', { style: { fontSize: 12 } }, 'A')], ['md', h('span', { style: { fontSize: 15 } }, 'A')], ['lg', h('span', { style: { fontSize: 19 } }, 'A')]], p.onFs),
    seg(L('Màu hiển thị', 'Colours'), p.contrast, [['default', L('Mặc định', 'Standard')], ['dark', L('Nền tối', 'White on black')], ['yellow', L('Chữ vàng', 'Yellow on black')]], p.onContrast),
    p.onHideTimer ? seg(L('Đồng hồ', 'Timer'), p.hideTimer ? 'off' : 'on', [['on', L('Hiện', 'Show')], ['off', L('Ẩn', 'Hide')]], function (v) { p.onHideTimer(v === 'off'); }) : null,
    p.children);
}
function MenuButton(p) {
  var open = useState(false); var ref = useRef(null); var id = useId(); useOutside(ref, open[0], function () { open[1](false); });
  return h('div', { ref: ref, className: 'ex-menuw' },
    p.trigger({ open: open[0], toggle: function () { open[1](!open[0]); }, id: id }),
    open[0] ? h('div', { id: id, className: 'ex-menu', role: 'dialog', 'aria-label': p.label }, typeof p.children === 'function' ? p.children(function () { open[1](false); }) : p.children) : null);
}

/* ---------- Headers ---------- */
function ExamHeader(p) {
  var L = useL();
  return h('header', { className: 'ex-head' },
    h('div', { className: 'ex-head-brand' }, h(Logo, { height: 26 })),
    h('div', { className: 'ex-head-title' }, h('b', null, p.title), h(ExamClock, { seconds: p.seconds, running: p.running, onEnd: p.onTimeUp, hidden: p.hideTimer })),
    h('div', { className: 'ex-head-tools' }, p.tools || null,
      h('span', { className: 'ex-conn', role: 'img', 'aria-label': L('Đã kết nối — bài làm đang được lưu', 'Connected — your answers are saving'), title: L('Đã kết nối · tự động lưu', 'Connected · autosaving') }, h(Icon, { name: 'wifi', size: 20 })),
      h(MenuButton, { label: L('Tuỳ chọn', 'Options'), trigger: function (t) { return h('button', { type: 'button', className: 'ex-hbtn', 'aria-label': L('Tuỳ chọn', 'Options'), 'aria-haspopup': 'dialog', 'aria-expanded': t.open, 'aria-controls': t.id, onClick: t.toggle }, h(Icon, { name: 'menu', size: 22 })); } },
        function (close) {
          return h(ExamSettings, { fs: p.fs, onFs: p.onFs, contrast: p.contrast, onContrast: p.onContrast, hideTimer: p.hideTimer, onHideTimer: p.onHideTimer },
            h('div', { className: 'ex-set-links' }, p.onHelp ? h('button', { type: 'button', onClick: function () { close(); p.onHelp(); } }, h(Icon, { name: 'circle-help', size: 18 }), L('Hướng dẫn làm bài', 'How this test works')) : null,
              p.onExit ? h('button', { type: 'button', onClick: function () { close(); p.onExit(); } }, h(Icon, { name: 'log-out', size: 18 }), L('Rời bài thi', 'Leave the test')) : null));
        })));
}
function PracticeHeader(p) {
  var L = useL();
  return h('header', { className: 'ex-phead' },
    h('div', { className: 'ex-phead-l' }, h('button', { type: 'button', className: 'ex-x', 'aria-label': L('Đóng bài làm', 'Close the test'), onClick: p.onExit }, h(Icon, { name: 'x', size: 18 })),
      h('div', { className: 'ex-phead-t' }, h('b', null, p.title), p.sub ? h('span', null, p.sub) : null)),
    h('div', { className: 'ex-phead-c' }, p.hideTimer ? null : h(ExamClock, { dir: 'up', seconds: p.seconds || 0, running: p.running })),
    h('div', { className: 'ex-phead-r' }, p.save || null,
      p.onNotes ? h('button', { type: 'button', className: 'ex-pill', onClick: p.onNotes }, h(Icon, { name: 'notebook-pen', size: 16 }), L('Xem note', 'Notes'), p.notes ? h('span', { className: 'ex-pill-n' }, p.notes) : null) : null,
      h(MenuButton, { label: L('Cài đặt', 'Settings'), trigger: function (t) { return h('button', { type: 'button', className: 'ex-pill', 'aria-haspopup': 'dialog', 'aria-expanded': t.open, 'aria-controls': t.id, onClick: t.toggle }, h(Icon, { name: 'settings', size: 16 }), L('Cài đặt', 'Settings')); } },
        h(ExamSettings, { fs: p.fs, onFs: p.onFs, contrast: p.contrast, onContrast: p.onContrast, hideTimer: p.hideTimer, onHideTimer: p.onHideTimer }))));
}
function ToolRail(p) {
  var L = useL();
  return h('aside', { className: 'ex-rail', 'aria-label': L('Công cụ', 'Tools') }, h('p', { className: 'ex-rail-t' }, L('Công cụ', 'Tools')),
    p.tools.map(function (t) {
      var on = p.active === t.id;
      return h('button', { key: t.id, type: 'button', className: 'ex-tool', 'aria-pressed': t.toggle === false ? undefined : on, 'aria-keyshortcuts': t.key, onClick: function () { if (t.toggle === false) { if (t.onClick) t.onClick(); } else p.onTool(on ? null : t.id); } },
        h(Icon, { name: t.icon, size: 20 }), h('span', null, t.label), t.key ? h('kbd', null, L('Phím ', 'Key ') + t.key.toUpperCase()) : null);
    }), p.children);
}
function ExamFrame(p) {
  return h('div', { className: 'ex', 'data-theme': p.mode === 'exam' ? 'exam' : undefined, 'data-mode': p.mode || 'practice', 'data-fs': p.fs || 'md', 'data-contrast': p.contrast || 'default', 'data-skill': p.skill }, p.header,
    h('div', { className: 'ex-body' }, p.rail || null, h('main', { className: 'ex-main' }, p.banner || null, h('div', { className: 'ex-stage' }, p.children))),
    p.footer, p.overlays);
}

/* ---------- Shared bits for the full tests ---------- */
var LOOK = {
  rooftop: { ipa: '/ˈruːftɒp/', pos: 'noun', vi: 'mái nhà, sân thượng', en: 'the outside top surface of a building' },
  membrane: { ipa: '/ˈmembreɪn/', pos: 'noun', vi: 'lớp màng (chống thấm)', en: 'a thin sheet that stops water passing through' },
  infrastructure: { ipa: '/ˈɪnfrəstrʌktʃə/', pos: 'noun', vi: 'cơ sở hạ tầng', en: 'basic systems a city needs, such as roads and drains' },
  insulation: { ipa: '/ˌɪnsjuˈleɪʃn/', pos: 'noun', vi: 'lớp cách nhiệt', en: 'material that stops heat escaping or entering' },
  runoff: { ipa: '/ˈrʌnɒf/', pos: 'noun', vi: 'nước mưa chảy tràn', en: 'rain that flows off a surface instead of soaking in' },
  biodiversity: { ipa: '/ˌbaɪəʊdaɪˈvɜːsəti/', pos: 'noun', vi: 'đa dạng sinh học', en: 'the variety of plants and animals in a place' },
  sceptics: { ipa: '/ˈskeptɪks/', pos: 'noun', vi: 'người hoài nghi', en: 'people who doubt that something is true or useful' },
  consolidate: { ipa: '/kənˈsɒlɪdeɪt/', pos: 'verb', vi: 'củng cố', en: 'to make something stronger or more stable' },
  hydroponic: { ipa: '/ˌhaɪdrəˈpɒnɪk/', pos: 'adj', vi: 'thuỷ canh', en: 'grown in water with nutrients, without soil' },
  yield: { ipa: '/jiːld/', pos: 'noun', vi: 'sản lượng', en: 'the amount a crop produces' },
  hippocampus: { ipa: '/ˌhɪpəˈkæmpəs/', pos: 'noun', vi: 'hồi hải mã (vùng não)', en: 'a part of the brain involved in memory' },
  deprivation: { ipa: '/ˌdeprɪˈveɪʃn/', pos: 'noun', vi: 'sự thiếu hụt', en: 'not having enough of something you need' },
  supplement: { ipa: '/ˈsʌplɪmənt/', pos: 'noun', vi: 'thực phẩm bổ sung', en: 'something added to your diet, e.g. vitamin pills' }
};
function lookupEntry(word, lang) {
  var w = String(word || '').toLowerCase().replace(/[^a-z\-]/g, ''); var e = LOOK[w] || LOOK[w.replace(/s$/, '')];
  if (!e) return { word: word, ipa: '', pos: '', meaning: lang === 'en' ? 'Not in the sample dictionary yet — the full dictionary covers every passage word.' : 'Chưa có trong từ điển mẫu — bản đầy đủ tra được mọi từ trong bài.' };
  return { word: w, ipa: e.ipa, pos: e.pos, meaning: lang === 'en' ? e.en : e.vi };
}
function SubmitModal(p) {
  var x = useExam(); var L = useL(); if (!p.open) return null;
  var un = [], fl = []; x.groups.forEach(function (g) { for (var n = g.from; n <= g.to; n++) { if (!x.answered(n)) un.push(n); if (x.flags[n]) fl.push(n); } });
  var total = x.groups.length ? x.groups[x.groups.length - 1].to - x.groups[0].from + 1 : 0;
  return h(Modal, { open: true, onClose: p.onClose, icon: p.timeUp ? 'timer' : 'send', title: p.timeUp ? L('Hết giờ làm bài', 'Time is up') : p.title,
    description: p.timeUp ? L('Bài làm đã được lưu. Nộp để xem kết quả.', 'Your answers are saved. Submit to see your result.') : L('Bạn đã trả lời ', 'You have answered ') + (total - un.length) + '/' + total + L(' câu.', ' questions.') + (un.length ? L(' Câu chưa làm sẽ tính là sai.', ' Unanswered questions count as incorrect.') : ''),
    footer: [p.timeUp ? null : h(Button, { key: 1, variant: 'secondary', onClick: p.onClose }, L('Làm tiếp', 'Keep working')), h(Button, { key: 2, variant: p.exam ? 'navy' : 'primary', icon: 'send', onClick: p.onSubmit }, L('Nộp bài', 'Submit'))] },
    un.length ? h('div', { className: 'ex-sumlist' }, h('p', null, L('Chưa làm', 'Not answered'), ' · ', un.length), h('div', { className: 'ex-cells' }, un.slice(0, 40).map(function (n) { return h('button', { key: n, type: 'button', className: 'ex-cell', onClick: function () { p.onClose(); x.go(n); } }, n); }))) : null,
    fl.length ? h('div', { className: 'ex-sumlist' }, h('p', null, L('Đánh dấu xem lại', 'Marked for review'), ' · ', fl.length), h('div', { className: 'ex-cells' }, fl.map(function (n) { return h('button', { key: n, type: 'button', className: 'ex-cell', 'data-flag': true, 'data-a': x.answered(n) || undefined, onClick: function () { p.onClose(); x.go(n); } }, n); }))) : null);
}
function ExitModal(p) {
  var L = useL(); if (!p.open) return null;
  return h(Modal, { open: true, onClose: p.onClose, icon: 'log-out', title: p.exam ? L('Rời bài thi thử?', 'Leave the Exam Simulation?') : L('Thoát bài luyện?', 'Leave this practice?'),
    description: p.exam ? L('Câu trả lời đã được lưu, nhưng đồng hồ vẫn chạy và bài chỉ có kết quả khi bạn nộp.', 'Your answers are saved, but the clock keeps running and you only get a result after submitting.') : L('Bài làm được lưu tự động. Bạn có thể làm tiếp từ Lịch sử.', 'Your answers are saved. You can carry on from History.'),
    footer: [h(Button, { key: 1, variant: 'secondary', onClick: p.onClose }, L('Ở lại', 'Stay')), h(Button, { key: 2, variant: p.exam ? 'navy' : 'primary', 'aria-label': L('Thoát bài làm', 'Exit the test'), onClick: p.onExit }, L('Thoát', 'Leave'))] });
}
function HelpModal(p) {
  var L = useL(); if (!p.open) return null;
  var rows = p.rows || [
    ['move-horizontal', L('Kéo thanh giữa hai khung để đổi độ rộng (hoặc dùng phím ← →).', 'Drag the bar between the panes to resize them (or use ← →).')],
    ['highlighter', L('Bôi đen chữ trong bài đọc để tô sáng hoặc ghi chú.', 'Select passage text to highlight it or add a note.')],
    ['flag', L('Bấm cờ cạnh câu hỏi để đánh dấu xem lại.', 'Use the flag next to a question to mark it for review.')],
    ['mouse-pointer-click', L('Dạng kéo-thả: kéo đáp án vào ô, hoặc bấm đáp án rồi bấm ô.', 'Drag-and-drop questions: drag an option to a box, or press the option then the box.')],
    ['list-checks', L('Bấm số câu ở thanh dưới để chuyển nhanh.', 'Press a question number at the bottom to jump to it.')]];
  return h(Modal, { open: true, onClose: p.onClose, icon: 'circle-help', title: L('Cách làm bài trên máy', 'How the computer test works'), footer: h(Button, { onClick: p.onClose }, L('Đã hiểu', 'Got it')) },
    h('ul', { className: 'ex-help' }, rows.map(function (r, i) { return h('li', { key: i }, h(Icon, { name: r[0], size: 18 }), h('span', null, r[1])); })));
}
function NotesDrawer(p) {
  var L = useL(); if (!p.open) return null;
  return h(Drawer, { open: true, onClose: p.onClose, title: L('Ghi chú của bạn', 'Your notes'), width: 380 },
    p.notes.length ? h('ul', { className: 'ex-notes-list' }, p.notes.map(function (n) {
      return h('li', { key: n.id }, h('p', { className: 'ex-notes-q' }, h('span', null, n.where), '“' + n.quote + '”'), n.text ? h('p', { className: 'ex-notes-t' }, n.text) : null,
        h('div', { className: 'ex-notes-a' }, h(Button, { size: 'sm', variant: 'secondary', icon: 'eye', onClick: function () { p.onShow(n); } }, L('Xem trong bài', 'Show in passage')), h(IconButton, { icon: 'trash', size: 'sm', label: L('Xoá ghi chú', 'Delete note'), onClick: function () { p.onDelete(n); } })));
    })) : h(EmptyState, { compact: true, mascot: 'reading', title: L('Chưa có ghi chú', 'No notes yet'), description: L('Bôi đen một đoạn trong bài đọc rồi chọn Ghi chú (phím N).', 'Select text in the passage and choose Note (key N).') }));
}

/* ---------- ReadingTest ---------- */
function ReadingTest(p) {
  var groups = R.useMemo(function () { return [].concat.apply([], p.test.passages.map(function (ps) { return ps.groups; })); }, [p.test]);
  return h(ExamProvider, { groups: groups, defaultAnswers: p.defaultAnswers, defaultFlags: p.defaultFlags, defaultCurrent: p.defaultCurrent, review: p.review, mode: p.mode }, h(ReadingInner, p));
}
function ReadingInner(p) {
  var x = useExam(); var L = useL(); var lang = useLang().lang; var T = p.test; var exam = p.mode === 'exam';
  var parts = T.passages.map(function (ps, i) { return { id: ps.id, label: (exam ? 'Part ' : 'Passage ') + (i + 1), from: ps.groups[0].from, to: ps.groups[ps.groups.length - 1].to }; });
  var pi = Math.max(0, parts.findIndex(function (pt) { return x.cur >= pt.from && x.cur <= pt.to; })); var P = T.passages[pi];
  var fs = useState(p.fontSize || 'md'); var ct = useState('default'); var hideT = useState(false); var tool = useState(p.defaultTool || null);
  var marks = useState(p.defaultMarks || {}); var notes = useState(false); var look = useState(p.defaultLookup || null); var sub = useState(p.defaultSubmit ? { open: true } : null); var ex = useState(false); var help = useState(false);
  var split = useState(p.defaultSplit || 50); var tab = useState('a');
  var all = []; Object.keys(marks[0]).forEach(function (k) { var ps = T.passages.filter(function (q) { return q.id === k; })[0]; marks[0][k].forEach(function (m) { if (m.k === 'note' && !all.some(function (a) { return a.id === m.id; })) all.push(Object.assign({ where: ps ? ps.label || ps.title : '', pid: k }, m)); }); });
  function setMarks(v) { var o = Object.assign({}, marks[0]); o[P.id] = v; marks[1](o); }
  var slots = headingSlots(P.groups);
  var passage = h(ExamPassage, { key: P.id, intro: P.intro, title: P.title, subtitle: P.subtitle, paras: P.paras, slots: slots, marks: marks[0][P.id] || [], onMarks: setMarks,
    tools: exam ? ['highlight', 'note'] : ['highlight', 'note', 'lookup'], tool: exam ? null : tool[0], onTool: tool[1], shortcuts: !exam, onLookup: function (o) { look[1](o); } });
  var qpane = h('div', { key: P.id, className: 'ex-qpane' }, P.groups.map(function (g) { return h(QuestionGroup, { key: g.id, group: g }); }));
  function submit() { sub[1]({ open: true }); }
  var header = exam
    ? h(ExamHeader, { title: p.title || T.title, seconds: p.seconds == null ? 3600 : p.seconds, running: p.running, onTimeUp: function () { sub[1]({ open: true, timeUp: true }); }, fs: fs[0], onFs: fs[1], contrast: ct[0], onContrast: ct[1], hideTimer: hideT[0], onHideTimer: hideT[1], onHelp: function () { help[1](true); }, onExit: function () { ex[1](true); } })
    : h(PracticeHeader, { title: p.title || T.title, sub: P.title, seconds: p.elapsed || 0, running: p.running, hideTimer: hideT[0], onHideTimer: hideT[1], onExit: function () { ex[1](true); }, onNotes: function () { notes[1](true); }, notes: all.length, fs: fs[0], onFs: fs[1], contrast: ct[0], onContrast: ct[1], save: h(AutosaveIndicator, { state: 'saved', savedAt: L('vừa xong', 'just now') }) });
  var rail = exam ? null : h(ToolRail, { active: tool[0], onTool: tool[1], tools: [
    { id: 'highlight', icon: 'highlighter', label: L('Tô sáng', 'Highlight'), key: 'h' }, { id: 'note', icon: 'sticky-note', label: L('Ghi chú', 'Notes'), key: 'n' }, { id: 'lookup', icon: 'languages', label: L('Tra từ vựng', 'Look up'), key: 't' }] },
    h('button', { type: 'button', className: 'ex-tool ex-tool-help', onClick: function () { help[1](true); } }, h(Icon, { name: 'circle-help', size: 20 }), h('span', null, L('Hướng dẫn', 'Help'))));
  var banner = exam ? h('div', { className: 'ex-banner' }, h('b', null, 'Part ' + (pi + 1)), h('span', null, 'Read the text and answer questions ' + parts[pi].from + '–' + parts[pi].to + '.')) : null;
  var arrows = h('div', { className: 'ex-arrows' },
    h('button', { type: 'button', className: 'ex-arrow', 'aria-label': L('Câu trước', 'Previous question'), disabled: x.cur <= parts[0].from, onClick: function () { x.go(Math.max(parts[0].from, x.cur - 1)); } }, h(Icon, { name: 'arrow-left', size: 22 })),
    h('button', { type: 'button', className: 'ex-arrow', 'aria-label': L('Câu sau', 'Next question'), disabled: x.cur >= parts[parts.length - 1].to, onClick: function () { x.go(Math.min(parts[parts.length - 1].to, x.cur + 1)); } }, h(Icon, { name: 'arrow-right', size: 22 })));
  var lk = look[0] ? lookupEntry(look[0].word, lang) : null;
  return h(ExamFrame, { mode: p.mode, skill: 'reading', fs: fs[0], contrast: ct[0], header: header, rail: rail, banner: banner,
    footer: h(PartNav, { variant: exam ? 'exam' : 'practice', parts: parts, onSubmit: submit, submitLabel: exam ? L('Nộp bài', 'Submit') : L('Hoàn thành', 'Finish') }),
    overlays: [
      lk ? h('div', { key: 'lk', className: 'ex-lookw', style: { left: Math.max(12, Math.min(window.innerWidth - 352, look[0].x - 170)), top: Math.min(window.innerHeight - 330, look[0].y) } },
        h(LookupPopover, { inline: true, entry: lk, sets: [{ id: 'read', name: L('Từ trong bài đọc', 'Words from reading'), count: 26 }, { id: 'env', name: 'Environment', count: 48 }] }),
        h(IconButton, { icon: 'x', size: 'sm', label: L('Đóng', 'Close'), className: 'ex-lookx', onClick: function () { look[1](null); } })) : null,
      h(SubmitModal, { key: 'sm', open: !!sub[0], timeUp: sub[0] && sub[0].timeUp, exam: exam, title: exam ? L('Nộp bài Reading?', 'Submit your Reading answers?') : L('Hoàn thành bài luyện?', 'Finish this practice?'), onClose: function () { sub[1](null); }, onSubmit: function () { sub[1](null); if (p.onSubmit) p.onSubmit(x.score()); } }),
      h(ExitModal, { key: 'ex', open: ex[0], exam: exam, onClose: function () { ex[1](false); }, onExit: function () { ex[1](false); if (p.onExit) p.onExit(); } }),
      h(HelpModal, { key: 'hp', open: help[0], onClose: function () { help[1](false); } }),
      h(NotesDrawer, { key: 'nd', open: notes[0], notes: all, onClose: function () { notes[1](false); },
        onDelete: function (n) { var o = Object.assign({}, marks[0]); o[n.pid] = (o[n.pid] || []).filter(function (m) { return m.id !== n.id; }); marks[1](o); },
        onShow: function (n) { notes[1](false); var ps = T.passages.filter(function (q) { return q.id === n.pid; })[0]; if (ps && ps !== P) x.setCur(ps.groups[0].from); tab[1]('a'); setTimeout(function () { var el = document.querySelector('mark[data-note="' + n.id + '"]'); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 120); } })] },
    h(SplitPane, { a: passage, b: qpane, split: split[0], onSplit: split[1], defaultSplit: p.defaultSplit || 50, tab: tab[0], onTab: tab[1] }),
    exam ? arrows : null);
}

/* ---------- Listening ---------- */
function AudioStrip(p) {
  var L = useL(); var exam = p.mode === 'exam'; var dur = p.duration || 360;
  var t = useState(p.start || 0); var play = useState(!!p.playing); var spd = useState(1);
  useEffect(function () { t[1](p.start || 0); }, [p.start, p.title]);
  useEffect(function () {
    if (!play[0]) return;
    var k = setInterval(function () { t[1](function (v) { var n = Math.min(dur, v + spd[0]); if (n >= dur) { play[1](false); if (p.onEnd) setTimeout(p.onEnd, 0); } return n; }); }, 1000);
    return function () { clearInterval(k); };
  }, [play[0], spd[0], dur]);
  var pct = Math.min(100, t[0] / dur * 100);
  if (exam) return h('div', { className: 'ex-audio ex-audio-exam', role: 'group', 'aria-label': 'Audio' },
    h('span', { className: 'ex-audio-ic' }, h(Icon, { name: 'headphones', size: 18 })),
    h('span', { className: 'ex-audio-st', role: 'status' }, play[0] ? h('span', { className: 'ah-audio-wave ah-anim', 'aria-hidden': true }, h('i'), h('i'), h('i'), h('i')) : null, play[0] ? L('Đang phát · ', 'Playing · ') + p.title : t[0] >= dur ? L('Đã phát xong · ', 'Finished · ') + p.title : L('Sắp phát · ', 'Up next · ') + p.title),
    h('span', { className: 'ex-audio-bar', 'aria-hidden': true }, h('i', { style: { width: pct + '%' } })),
    h('span', { className: 'ex-audio-tm ah-num' }, fmtTime(t[0]) + ' / ' + fmtTime(dur)),
    h('span', { className: 'ex-audio-note' }, L('Audio chỉ phát một lần', 'The recording plays once')));
  return h('div', { className: 'ex-audio', role: 'group', 'aria-label': 'Audio: ' + p.title },
    h('button', { type: 'button', className: 'ex-audio-play', 'aria-label': play[0] ? L('Tạm dừng', 'Pause') : L('Phát', 'Play'), onClick: function () { if (t[0] >= dur) t[1](0); play[1](!play[0]); } }, h(Icon, { name: play[0] ? 'pause' : 'play', size: 18 })),
    h('button', { type: 'button', className: 'ex-audio-btn', 'aria-label': L('Lùi 5 giây', 'Back 5 seconds'), onClick: function () { t[1](Math.max(0, t[0] - 5)); } }, h(Icon, { name: 'rotate-ccw', size: 16 }), '5s'),
    h('b', { className: 'ex-audio-title' }, p.title),
    h('span', { className: 'ex-audio-tm ah-num' }, fmtTime(t[0])),
    h('span', { className: 'ex-audio-seek' }, h('span', { className: 'ex-audio-bar', 'aria-hidden': true }, h('i', { style: { width: pct + '%' } })),
      h('input', { type: 'range', min: 0, max: dur, value: t[0], 'aria-label': L('Tua audio', 'Seek'), 'aria-valuetext': fmtTime(t[0]) + ' / ' + fmtTime(dur), onChange: function (e) { t[1](+e.target.value); } })),
    h('span', { className: 'ex-audio-tm ah-num' }, fmtTime(dur)),
    h('label', { className: 'ex-audio-spd' }, h('span', { className: 'ah-sr' }, L('Tốc độ', 'Speed')), h('select', { value: spd[0], onChange: function (e) { spd[1](+e.target.value); } }, [0.75, 1, 1.25, 1.5].map(function (s) { return h('option', { key: s, value: s }, s + '×'); }))));
}
function ListeningTest(p) {
  var groups = R.useMemo(function () { return [].concat.apply([], p.test.parts.map(function (ps) { return ps.groups; })); }, [p.test]);
  return h(ExamProvider, { groups: groups, defaultAnswers: p.defaultAnswers, defaultFlags: p.defaultFlags, defaultCurrent: p.defaultCurrent, review: p.review, mode: p.mode }, h(ListeningInner, p));
}
function ListeningInner(p) {
  var x = useExam(); var L = useL(); var T = p.test; var exam = p.mode === 'exam';
  var parts = T.parts.map(function (ps, i) { return { id: ps.id, label: 'Part ' + (i + 1), from: ps.groups[0].from, to: ps.groups[ps.groups.length - 1].to }; });
  var pi = Math.max(0, parts.findIndex(function (pt) { return x.cur >= pt.from && x.cur <= pt.to; })); var P = T.parts[pi];
  var fs = useState('md'); var ct = useState('default'); var hideT = useState(false); var vol = useState(80);
  var sub = useState(null); var ex = useState(false); var help = useState(false); var notes = useState(p.defaultNotes || ''); var split = useState(p.defaultSplit || 66); var tab = useState('a'); var side = useState('notes');
  var qpane = h('div', { key: P.id, className: 'ex-qpane ex-qpane-l' }, h('h2', { className: 'ex-ltitle' }, P.title), P.groups.map(function (g) { return h(QuestionGroup, { key: g.id, group: g }); }));
  var header = exam
    ? h(ExamHeader, { title: p.title || T.title, seconds: p.seconds == null ? 1800 : p.seconds, running: p.running, onTimeUp: function () { sub[1]({ open: true, timeUp: true }); }, fs: fs[0], onFs: fs[1], contrast: ct[0], onContrast: ct[1], hideTimer: hideT[0], onHideTimer: hideT[1], onHelp: function () { help[1](true); }, onExit: function () { ex[1](true); },
      tools: h('label', { className: 'ex-vol' }, h(Icon, { name: vol[0] ? 'volume-2' : 'volume-x', size: 20 }), h('span', { className: 'ah-sr' }, L('Âm lượng', 'Volume')), h('input', { type: 'range', min: 0, max: 100, value: vol[0], onChange: function (e) { vol[1](+e.target.value); } })) })
    : h(PracticeHeader, { title: p.title || T.title, sub: P.title, seconds: p.elapsed || 0, running: p.running, hideTimer: hideT[0], onHideTimer: hideT[1], onExit: function () { ex[1](true); }, fs: fs[0], onFs: fs[1], contrast: ct[0], onContrast: ct[1], save: h(AutosaveIndicator, { state: 'saved', savedAt: L('vừa xong', 'just now') }) });
  var banner = h(R.Fragment, null,
    exam ? h('div', { className: 'ex-banner' }, h('b', null, 'Part ' + (pi + 1)), h('span', null, 'Listen and answer questions ' + parts[pi].from + '–' + parts[pi].to + '.')) : null,
    h(AudioStrip, { key: P.id, mode: p.mode, title: 'Part ' + (pi + 1) + ' — ' + P.title, duration: P.duration, start: P.start || 0, playing: p.audioPlaying != null ? p.audioPlaying : (p.running && !p.review) }));
  var sidePane = h('div', { className: 'ex-side' },
    h('div', { className: 'ex-side-tabs', role: 'tablist' }, [['notes', L('Ghi chú', 'Notes'), 'sticky-note'], ['tr', 'Transcript', 'notepad-text']].map(function (o) { return h('button', { key: o[0], type: 'button', role: 'tab', 'aria-selected': side[0] === o[0], onClick: function () { side[1](o[0]); } }, h(Icon, { name: o[2], size: 16 }), o[1]); })),
    side[0] === 'notes' ? h('textarea', { className: 'ex-notepad', value: notes[0], onChange: function (e) { notes[1](e.target.value); }, 'aria-label': L('Ghi chú khi nghe', 'Notes while listening'), placeholder: L('Ghi nhanh số, tên riêng, từ khoá bạn nghe được…', 'Jot down numbers, names and keywords as you listen…') })
      : p.review ? h('div', { className: 'ex-transcript' }, (P.transcript || []).map(function (ln, i) { return h('p', { key: i }, ln[0] ? h('b', null, ln[0] + ': ') : null, ln[1]); }))
        : h('div', { className: 'ex-locked' }, h(Icon, { name: 'lock', size: 22 }), h('b', null, L('Transcript mở sau khi nộp bài', 'The transcript unlocks after you submit')), h('span', null, L('Nghe trước để luyện tai — sau đó đối chiếu từng câu.', 'Listen first to train your ear, then check line by line.'))));
  return h(ExamFrame, { mode: p.mode, skill: 'listening', fs: fs[0], contrast: ct[0], header: header, banner: banner,
    footer: h(PartNav, { variant: exam ? 'exam' : 'practice', parts: parts, onSubmit: function () { sub[1]({ open: true }); }, submitLabel: exam ? L('Nộp bài', 'Submit') : L('Hoàn thành', 'Finish') }),
    overlays: [
      h(SubmitModal, { key: 'sm', open: !!sub[0], timeUp: sub[0] && sub[0].timeUp, exam: exam, title: exam ? L('Nộp bài Listening?', 'Submit your Listening answers?') : L('Hoàn thành bài luyện?', 'Finish this practice?'), onClose: function () { sub[1](null); }, onSubmit: function () { sub[1](null); if (p.onSubmit) p.onSubmit(x.score()); } }),
      h(ExitModal, { key: 'ex', open: ex[0], exam: exam, onClose: function () { ex[1](false); }, onExit: function () { ex[1](false); if (p.onExit) p.onExit(); } }),
      h(HelpModal, { key: 'hp', open: help[0], onClose: function () { help[1](false); }, rows: [
        ['headphones', exam ? L('Audio tự phát và chỉ phát một lần; dùng thanh âm lượng ở góc trên.', 'The audio starts by itself and plays once; use the volume slider at the top.') : L('Phát, tạm dừng, lùi 5 giây và đổi tốc độ ở thanh audio.', 'Play, pause, go back 5 seconds and change speed on the audio bar.')],
        ['pencil', L('Gõ đáp án vào ô có số câu. Chính tả phải đúng.', 'Type answers into the numbered boxes. Spelling counts.')],
        ['flag', L('Bấm cờ cạnh câu hỏi để đánh dấu xem lại.', 'Use the flag next to a question to mark it for review.')],
        ['list-checks', L('Bấm số câu ở thanh dưới để chuyển nhanh.', 'Press a question number at the bottom to jump to it.')]] })] },
    exam ? h('div', { className: 'ex-single' }, qpane) : h(SplitPane, { a: qpane, b: sidePane, split: split[0], onSplit: split[1], tab: tab[0], onTab: tab[1], min: 45, max: 80, defaultSplit: 66, labels: [L('Câu hỏi', 'Questions'), L('Ghi chú', 'Notes')] }));
}

/* ---------- Writing ---------- */
function wordCount(s) { s = String(s || '').trim(); return s ? s.split(/\s+/).length : 0; }
function WritingTest(p) {
  var L = useL(); var T = p.test; var exam = p.mode === 'exam';
  var ti = useState(p.defaultTask || 0); var texts = useState(p.defaultTexts || T.tasks.map(function () { return ''; }));
  var fs = useState('md'); var ct = useState('default'); var hideT = useState(false); var sub = useState(null); var ex = useState(false); var help = useState(false); var split = useState(p.defaultSplit || 46); var tab = useState('b');
  var tool = useState(p.defaultTool || null); var chk = useState({});
  var K = T.tasks[ti[0]]; var wc = texts[0].map(wordCount);
  function setText(v) { var a = texts[0].slice(); a[ti[0]] = v; texts[1](a); }
  var prompt = h('article', { className: 'ex-wprompt' },
    exam ? null : h('p', { className: 'ex-pintro' }, md(K.time)),
    h('div', { className: 'ex-wbox' }, K.prompt.map(function (s, i) { return h('p', { key: i, className: i === 0 ? 'ex-wlead' : null }, md(s)); })),
    K.figure ? h('figure', { className: 'ex-wfig' }, K.figure, K.caption ? h('figcaption', null, K.caption) : null) : null);
  var editor = h('div', { className: 'ex-weditor' },
    h('label', { className: 'ah-sr', htmlFor: 'ex-w' + ti[0] }, L('Bài viết ', 'Your answer for ') + K.label),
    h('textarea', { key: ti[0], id: 'ex-w' + ti[0], className: 'ex-wtext', value: texts[0][ti[0]], spellCheck: false, autoCorrect: 'off', autoCapitalize: 'off', placeholder: exam ? '' : L('Bắt đầu viết bài ở đây…', 'Start writing here…'), onChange: function (e) { setText(e.target.value); } }),
    h('div', { className: 'ex-wfoot' }, h('span', { className: cx('ex-wc', wc[ti[0]] < K.min && 'is-under'), 'aria-live': 'polite' }, L('Số từ: ', 'Word count: '), h('b', { className: 'ah-num' }, wc[ti[0]])),
      exam ? null : h('span', { className: 'ex-wmin' }, wc[ti[0]] < K.min ? L('Cần thêm ', 'Write ') + (K.min - wc[ti[0]]) + L(' từ để đạt tối thiểu ', ' more words to reach ') + K.min : L('Đã đạt tối thiểu ', 'Minimum reached: ') + K.min + L(' từ', ' words')),
      h('span', { style: { marginLeft: 'auto' } }, h(AutosaveIndicator, { state: 'saved', savedAt: L('vừa xong', 'just now') }))));
  var parts = T.tasks.map(function (k, i) { return { id: k.id, label: exam ? 'Part ' + (i + 1) : k.label, from: i, to: i }; });
  var counts = T.tasks.map(function (k, i) { return wc[i] + L(' từ', ' words'); });
  var header = exam
    ? h(ExamHeader, { title: p.title || T.title, seconds: p.seconds == null ? 3600 : p.seconds, running: p.running, onTimeUp: function () { sub[1]({ timeUp: true }); }, fs: fs[0], onFs: fs[1], contrast: ct[0], onContrast: ct[1], hideTimer: hideT[0], onHideTimer: hideT[1], onHelp: function () { help[1](true); }, onExit: function () { ex[1](true); } })
    : h(PracticeHeader, { title: p.title || T.title, sub: K.label, seconds: p.elapsed || 0, running: p.running, hideTimer: hideT[0], onHideTimer: hideT[1], onExit: function () { ex[1](true); }, fs: fs[0], onFs: fs[1], contrast: ct[0], onContrast: ct[1] });
  var tools = [{ id: 'checklist', icon: 'list-checks', label: L('Checklist đề', 'Task checklist') }, { id: 'phrases', icon: 'message-square-text', label: L('Cụm từ hay', 'Useful phrases') }, { id: 'aimi', icon: 'sparkles', label: L('Hỏi Aimi', 'Ask Aimi') }];
  var panel = null;
  if (!exam && tool[0]) {
    var inner;
    if (tool[0] === 'checklist') inner = h('div', { className: 'stack' }, (K.checklist || []).map(function (c, i) { var id = K.id + i; return h(Checkbox, { key: id, label: c, checked: !!chk[0][id], onChange: function () { var o = Object.assign({}, chk[0]); o[id] = !o[id]; chk[1](o); } }); }));
    else if (tool[0] === 'phrases') inner = h('div', { className: 'ex-phrases' }, (K.phrases || []).map(function (ph) { return h('button', { key: ph, type: 'button', className: 'ex-phrase', onClick: function () { var v = texts[0][ti[0]]; setText(v + (v && !/\s$/.test(v) ? ' ' : '') + ph + ' '); } }, h(Icon, { name: 'plus', size: 14 }), ph); }), h('p', { className: 'ah-hint' }, L('Bấm để chèn vào cuối bài.', 'Press to add it to the end of your answer.')));
    else inner = h('div', { className: 'stack' }, h('div', { style: { display: 'flex', gap: 10, alignItems: 'center' } }, h(Mascot, { state: 'ai', size: 40 }), h('b', null, L('Aimi gợi ý, không viết thay', 'Aimi suggests — never writes it for you'))), h('p', { className: 'ah-hint', style: { margin: 0 } }, L('Hỏi Aimi về ý tưởng, cấu trúc đoạn hoặc kiểm tra một câu.', 'Ask about ideas, paragraph structure, or check one sentence.')), h(Button, { size: 'sm', variant: 'secondary', icon: 'sparkles' }, L('Mở Hỏi Aimi', 'Open Ask Aimi')));
    panel = h('aside', { className: 'ex-wpanel', 'aria-label': tools.filter(function (t) { return t.id === tool[0]; })[0].label }, h('div', { className: 'ex-wpanel-h' }, h('b', null, tools.filter(function (t) { return t.id === tool[0]; })[0].label), h(IconButton, { icon: 'x', size: 'sm', label: L('Đóng', 'Close'), onClick: function () { tool[1](null); } })), inner);
  }
  return h(ExamFrame, { mode: p.mode, skill: 'writing', fs: fs[0], contrast: ct[0], header: header,
    rail: exam ? null : h(ToolRail, { tools: tools, active: tool[0], onTool: tool[1] }),
    banner: exam ? h('div', { className: 'ex-banner' }, h('b', null, 'Part ' + (ti[0] + 1)), h('span', null, md(K.time))) : null,
    footer: h(PartNav, { variant: exam ? 'exam' : 'practice', parts: parts, part: ti[0], counts: counts, onPart: function (i) { ti[1](i); }, onSubmit: function () { sub[1]({}); }, submitLabel: exam ? L('Nộp bài', 'Submit') : L('Hoàn thành', 'Finish') }),
    overlays: [
      sub[0] ? h(Modal, { key: 'sm', open: true, onClose: function () { sub[1](null); }, icon: sub[0].timeUp ? 'timer' : 'send', title: sub[0].timeUp ? L('Hết giờ làm bài', 'Time is up') : L('Nộp bài Writing?', 'Submit your Writing?'),
        description: T.tasks.map(function (k, i) { return k.label + ': ' + (wc[i] ? wc[i] + L(' từ', ' words') : L('chưa viết', 'not started')); }).join(' · ') + L('. Sau khi nộp sẽ không sửa được.', '. You can’t edit after submitting.'),
        footer: [sub[0].timeUp ? null : h(Button, { key: 1, variant: 'secondary', onClick: function () { sub[1](null); } }, L('Viết tiếp', 'Keep writing')), h(Button, { key: 2, variant: exam ? 'navy' : 'primary', icon: 'send', onClick: function () { sub[1](null); if (p.onSubmit) p.onSubmit(texts[0]); } }, L('Nộp bài', 'Submit'))] }) : null,
      h(ExitModal, { key: 'ex', open: ex[0], exam: exam, onClose: function () { ex[1](false); }, onExit: function () { ex[1](false); if (p.onExit) p.onExit(); } }),
      h(HelpModal, { key: 'hp', open: help[0], onClose: function () { help[1](false); }, rows: [['move-horizontal', L('Kéo thanh giữa để đổi độ rộng đề bài và khung viết.', 'Drag the middle bar to resize the task and the writing area.')], ['list-checks', L('Chuyển Part 1 / Part 2 ở thanh dưới; số từ cập nhật khi bạn gõ.', 'Switch between Part 1 and Part 2 at the bottom; the word count updates as you type.')], ['type', L('Không có kiểm tra chính tả — giống bài thi thật.', 'There is no spell-check — just like the real test.')]] })] },
    h('div', { className: 'ex-wstage' + (panel ? ' has-panel' : '') }, h(SplitPane, { key: 'w', a: prompt, b: editor, split: split[0], onSplit: split[1], tab: tab[0], onTab: tab[1], min: 30, max: 70, defaultSplit: 46, labels: [L('Đề bài', 'Task'), L('Bài viết', 'Your answer')] }), panel));
}

window.Aimhigh = Object.assign(window.Aimhigh || {}, {
  ExamProvider: ExamProvider, useExam: useExam, SplitPane: SplitPane, ExamPassage: ExamPassage, QuestionGroup: QuestionGroup, headingSlots: headingSlots,
  PartNav: PartNav, ExamClock: ExamClock, ExamSettings: ExamSettings, ExamHeader: ExamHeader, PracticeHeader: PracticeHeader, ToolRail: ToolRail, ExamFrame: ExamFrame,
  AudioStrip: AudioStrip, SubmitModal: SubmitModal, ExitModal: ExitModal, HelpModal: HelpModal, NotesDrawer: NotesDrawer,
  ReadingTest: ReadingTest, ListeningTest: ListeningTest, WritingTest: WritingTest, scoreExam: scoreExam, wordCount: wordCount
});

})();
