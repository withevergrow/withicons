// forge/hand/soft3d/gallery-horizontal.mjs: a soft3d carousel: an upright centre photo card (sky, green hill, sun) as a thick
// rounded slab, with two receding cards peeking out at the left and right; replaces a flat slab flanked by two grey bars.
const N = 'gallery-horizontal'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#5B8DEF'), c3: v('c3', '#4FB463'), c4: v('c4', '#DCE6FA'), tint: v('tint', '#CFE4FA'), accent: v('accent', '#F5B53F'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${r2(y)}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${r2(x)} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${r2(y)}Z`
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
// a side card: thick slab, a shade darker (it sits behind), with a small sky window
const side = x => [
  P(rr(x, 7.4, 6, 10.6, 1.6), C.c1, 'wm-a'), P(rr(x, 7.4, 6, 10.6, 1.6), C.shadow, 'wm-a', 0.42),
  P(rr(x, 6.6, 6, 10.6, 1.6), C.c1, 'wm-a'), P(rr(x, 6.6, 6, 10.6, 1.6), C.shadow, 'wm-a', 0.16), P(rr(x, 6.6, 6, 10.6, 1.6), g, 'wm-a'),
  P(rr(x < 10 ? x + 1.1 : x + 2.1, 8.3, 2.8, 6.8, 0.8), C.tint, 'wm-a', 0.75),
]
export default function render() {
  const WIN = rr(7.9, 5.4, 8.2, 11.6, 1.2)
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.36), stop(0.42, C.shine, 0), stop(0.62, C.shadow, 0), stop(1, C.shadow, 0.24)]]]],
    ['ellipse', { cx: 12, cy: 21.7, rx: 9.8, ry: 1.3, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.7, rx: 6.6, ry: 0.9, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    ...side(1.5), ...side(16.5),
    P(rr(6, 4.4, 12, 16, 2.4), C.c1, 'wm-k'), P(rr(6, 4.4, 12, 16, 2.4), C.shadow, 'wm-k', 0.4),
    P(rr(6, 3.4, 12, 16, 2.4), C.c1, 'wm-k'), P(rr(6, 3.4, 12, 16, 2.4), g, 'wm-k'),
    ln('M8.6 4.5H15.4', C.shine, 0.6, 0.55),
    P(WIN, C.shadow, 'wm-k', 0.4),
    P(rr(8.1, 5.7, 7.8, 11.1, 1.1), C.tint, 'wm-k'),
    ['circle', { cx: 13.6, cy: 8.4, r: 1.5, fill: C.accent, class: 'wm-k' }],
    ['circle', { cx: 13.6, cy: 8.4, r: 1.5, fill: g, class: 'wm-k' }],
    P('M11.6 13.2L13.6 11.2Q14.3 10.6 15 11.2L15.9 12V15.7L13.8 16.8Z', C.c3, 'wm-k'),
    P('M11.6 13.2L13.6 11.2Q14.3 10.6 15 11.2L15.9 12V15.7L13.8 16.8Z', C.shadow, 'wm-k', 0.25),
    P('M8.1 13.6L10.4 11.3Q11.2 10.6 12 11.3L15.9 15.1V15.7A1.1 1.1 0 0 1 14.8 16.8H9.2A1.1 1.1 0 0 1 8.1 15.7Z', C.c3, 'wm-k'),
    P(rr(8.1, 5.7, 7.8, 11.1, 1.1), g, 'wm-k'),
    ln('M9.4 6.6H11.6', C.shine, 0.6, 0.65),
    ['circle', { cx: 10.4, cy: 18.4, r: 0.55, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-deco' }],
    ['circle', { cx: 12, cy: 18.4, r: 0.55, fill: C.shine, 'fill-opacity': 0.5, class: 'wm-deco' }],
    ['circle', { cx: 13.6, cy: 18.4, r: 0.55, fill: C.shine, 'fill-opacity': 0.5, class: 'wm-deco' }],
  ]
}
