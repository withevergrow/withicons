// forge/hand/soft3d/regex.mjs: a soft3d code tile reading ".*": a thick rounded tile with a chunky embossed pale asterisk at the
// upper right and a round amber period at the lower left; replaces a thin loose asterisk and a tiny dot.
const N = 'regex'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#3E7BE6'), c4: v('c4', '#F2F6FF'), accent: v('accent', '#F5B53F'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${r2(y)}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${r2(x)} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${r2(y)}Z`
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
// asterisk: three bars through (cx, cy), arm length a
const star = (cx, cy, a) => [90, 30, 150].map(t => {
  const dx = a * Math.cos(t * Math.PI / 180), dy = a * Math.sin(t * Math.PI / 180)
  return `M${r2(cx - dx)} ${r2(cy - dy)}L${r2(cx + dx)} ${r2(cy + dy)}`
}).join('')
export default function render() {
  const T = y => rr(2.2, y, 19.6, 16.6, 3.4)
  const S = star(14.4, 9.8, 4.6)
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.36), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.24)]]]],
    ['ellipse', { cx: 12, cy: 21.7, rx: 9.8, ry: 1.3, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.7, rx: 6.8, ry: 0.9, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    P(T(3.8), C.c1, 'wm-k'), P(T(3.8), C.shadow, 'wm-k', 0.4),
    P(T(2.9), C.c1, 'wm-k'), P(T(2.9), g, 'wm-k'),
    ln('M5.4 4H18.6', C.shine, 0.6, 0.55),
    // asterisk: a dark underside, the pale face, a lit upper edge
    ['path', { d: star(14.4, 10.5, 4.6), stroke: C.shadow, 'stroke-width': 3, 'stroke-opacity': 0.35, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: S, stroke: C.c4, 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['circle', { cx: 14.4, cy: 9.8, r: 1.4, fill: C.c4, class: 'wm-k' }],
    ln('M14 6V8.6M11 8.2L12.4 9', C.shine, 0.7, 0.8),
    // the period
    ['circle', { cx: 7.2, cy: 16.4, r: 2.1, fill: C.shadow, 'fill-opacity': 0.35, class: 'wm-a' }],
    ['circle', { cx: 7.2, cy: 15.8, r: 2.1, fill: C.accent, class: 'wm-a' }],
    ['circle', { cx: 7.2, cy: 15.8, r: 2.1, fill: g, class: 'wm-a' }],
    ln('M6.2 15.1Q6.6 14.5 7.3 14.4', C.shine, 0.6, 0.8, 'wm-a'),
  ]
}
