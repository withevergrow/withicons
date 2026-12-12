// forge/hand/soft3d/screwdriver.mjs: a soft3d flathead screwdriver on the diagonal: a chunky rounded handle with lengthwise
// grip ribs at the lower left, a steel ferrule and a long thin steel shaft ending in a flat tip at the upper right.
const N = 'screwdriver'
const r2 = n => +n.toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const C = { c1: v('c1', '#E5483A'), c2: v('c2', '#BFC7D2'), c3: v('c3', '#2B2B2E'), shine: v('shine', '#FFFFFF'), shadow: v('shadow', '#1D2130') }
const g = `url(#wg-soft3d-${N}-0)`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, fill, cls, o) => ['path', o == null ? { d, fill, class: cls } : { d, fill, 'fill-opacity': o, class: cls }]
const ln = (d, c, w, o, cls = 'wm-shine') => ['path', { d, stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', fill: 'none', class: cls }]
// local frame: t along the tool from the handle end (lower left) to the tip (upper right), w across it (toward the lower right)
const K = Math.SQRT1_2, OX = 4.5, OY = 19.3
const pt = (dy, t, w) => `${r2(OX + K * t + K * w)} ${r2(OY + dy - K * t + K * w)}`
const HANDLE = dy => `M${pt(dy, 2.2, -2.7)}L${pt(dy, 8.4, -2.7)}L${pt(dy, 9.8, -2.1)}L${pt(dy, 9.8, 2.1)}L${pt(dy, 8.4, 2.7)}L${pt(dy, 2.2, 2.7)}` +
  `A2.2 2.2 0 0 1 ${pt(dy, 0, 0.5)}L${pt(dy, 0, -0.5)}A2.2 2.2 0 0 1 ${pt(dy, 2.2, -2.7)}Z`
const FERRULE = dy => `M${pt(dy, 9.4, -1.45)}L${pt(dy, 11.2, -1.45)}L${pt(dy, 11.2, 1.45)}L${pt(dy, 9.4, 1.45)}Z`
const SHAFT = dy => `M${pt(dy, 11, -0.75)}L${pt(dy, 20.4, -0.75)}L${pt(dy, 21.7, -0.45)}L${pt(dy, 21.7, 0.45)}L${pt(dy, 20.4, 0.75)}L${pt(dy, 11, 0.75)}Z`
export default function render() {
  return [
    ['defs', {}, [['linearGradient', { id: `wg-soft3d-${N}-0`, x1: 0, y1: 0, x2: 1, y2: 1 }, [
      stop(0, C.shine, 0.4), stop(0.42, C.shine, 0), stop(0.6, C.shadow, 0), stop(1, C.shadow, 0.28)]]]],
    ['ellipse', { cx: 11, cy: 21.7, rx: 9.4, ry: 1.2, fill: C.shadow, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    ['ellipse', { cx: 8.4, cy: 21.6, rx: 5.6, ry: 0.85, fill: C.shadow, 'fill-opacity': 0.1, class: 'wm-shadow' }],
    // shaft + tip
    P(SHAFT(0.6), C.c2, 'wm-k'), P(SHAFT(0.6), C.shadow, 'wm-k', 0.5),
    P(SHAFT(0), C.c2, 'wm-k'), P(SHAFT(0), g, 'wm-k'),
    ln(`M${pt(0, 11.6, -0.3)}L${pt(0, 20.6, -0.3)}`, C.shine, 0.45, 0.85),
    // ferrule
    P(FERRULE(0.8), C.c2, 'wm-k'), P(FERRULE(0.8), C.shadow, 'wm-k', 0.5),
    P(FERRULE(0), C.c2, 'wm-k'), P(FERRULE(0), g, 'wm-k'),
    // handle
    P(HANDLE(0.9), C.c1, 'wm-k'), P(HANDLE(0.9), C.shadow, 'wm-k', 0.42),
    P(HANDLE(0), C.c1, 'wm-k'), P(HANDLE(0), g, 'wm-k'),
    ['path', { d: `M${pt(0, 2.4, -1.3)}L${pt(0, 8, -1.3)}M${pt(0, 2.4, 0)}L${pt(0, 8, 0)}M${pt(0, 2.4, 1.3)}L${pt(0, 8, 1.3)}`,
      stroke: C.c3, 'stroke-width': 0.7, 'stroke-opacity': 0.35, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ln(`M${pt(0, 1.6, -2)}L${pt(0, 8.4, -2)}`, C.shine, 0.7, 0.6),
  ]
}
