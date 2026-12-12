// forge/hand/soft3d/pill.mjs: a soft3d two-tone capsule lying on the diagonal: red upper-right half, white lower-left half, a
// shaded seam, a darker underside and a long top-left highlight; replaces a low-contrast all-white capsule.
const N = 'pill'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#E63946'), c2: v('c2', '#F6F7FA'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
// local frame: t along the capsule (lower-left to upper-right), w across it (toward the lower right)
const K = Math.SQRT1_2, L = 5.4, R = 4.1
const pt = (cy, t, w) => `${r2(12 + K * t + K * w)} ${r2(cy - K * t + K * w)}`
const half = (cy, s) => s > 0
  ? `M${pt(cy, 0, R)}L${pt(cy, L, R)}A${R} ${R} 0 0 0 ${pt(cy, L, -R)}L${pt(cy, 0, -R)}Z`
  : `M${pt(cy, 0, -R)}L${pt(cy, -L, -R)}A${R} ${R} 0 0 0 ${pt(cy, -L, R)}L${pt(cy, 0, R)}Z`
export default function render() {
  const Y = 11.4, YL = 12.3
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.4), stop(0.4, C.shine, 0), stop(0.6, C.shadow, 0), stop(1, C.shadow, 0.3)]]]],
    ['ellipse', { cx: 12, cy: 21.4, rx: 9, ry: 1.3, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 12, cy: 21.4, rx: 6, ry: 0.9, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    P(half(YL, -1), C.c2, 'wm-k'), P(half(YL, -1), C.shadow, 'wm-k', 0.45),
    P(half(YL, 1), C.c1, 'wm-k'), P(half(YL, 1), C.shadow, 'wm-k', 0.45),
    P(half(Y, -1), C.c2, 'wm-k'), P(half(Y, -1), g, 'wm-k'),
    P(half(Y, 1), C.c1, 'wm-k'), P(half(Y, 1), g, 'wm-k'),
    ['path', { d: `M${pt(Y, 0, -R)}L${pt(Y, 0, R)}`, stroke: C.shadow, 'stroke-width': 0.7, 'stroke-opacity': 0.3, fill: 'none', class: 'wm-k' }],
    ['path', { d: half(Y, -1), stroke: C.shadow, 'stroke-width': 0.4, 'stroke-opacity': 0.14, fill: 'none', class: 'wm-k' }],
    ln(`M${pt(Y, -L - 0.6, -2.4)}L${pt(Y, -0.9, -2.4)}`, C.shine, 1, 0.9),
    ln(`M${pt(Y, 0.9, -2.4)}L${pt(Y, L + 0.6, -2.4)}`, C.shine, 1, 0.6),
  ]
}
