// forge/hand/soft3d/layout-panel-left.mjs: a soft 3D app window: a dark rounded frame with three title-bar dots, a tall coral sidebar panel on the left and two amber content panels stacked on the right.
const N = 'layout-panel-left'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: lit at the upper left, shaded toward the lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// shift absolute path data (M L H V C Q A Z)
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// soft contact shadow on the floor
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light
const body = (d, c, { dy = 0.8, cls = 'wm-k', g = G } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.34, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
]
const FRAME = v('c3', '#3A404C'), SIDE = v('c1', '#EE5A3C'), PANEL = v('c2', '#F5A524'), DOTS = v('c4', '#BFC7D2')
export default function render() {
  const slab = (x, y, w, h, c, cls) => [
    P(rr(x, y + 0.6, w, h, 1), { fill: c }, cls), tone(rr(x, y + 0.6, w, h, 1), SH, 0.36, cls),
    P(rr(x, y, w, h, 1), { fill: c }, cls), P(rr(x, y, w, h, 1), { fill: G }, cls),
    ln(`M${f(x + 1)} ${f(y + 0.45)}H${f(x + w - 1)}`, SN, 0.45, 0.6, 'wm-shine'),
  ]
  return [
    ['defs', {}, [GLOSS]],
    ...ground(12, 21.6, 10.2, 1.2),
    ...body(rr(2, 2.6, 20, 17.8, 2.6), FRAME, { dy: 1 }),
    ln('M4.4 3.5H19.6', SN, 0.6, 0.45, 'wm-shine'),
    P(oval(4.6, 4.9, 0.6, 0.6), { fill: DOTS }), P(oval(6.6, 4.9, 0.6, 0.6), { fill: DOTS }), P(oval(8.6, 4.9, 0.6, 0.6), { fill: DOTS }),
    // the content well
    tone(rr(3.4, 6.6, 17.2, 12.4, 1.4), SH, 0.35),
    ...slab(4.2, 7.3, 5.8, 10.8, SIDE, 'wm-k'),
    ...slab(11.4, 7.3, 8.4, 4.6, PANEL, 'wm-a'),
    ...slab(11.4, 13.5, 8.4, 4.6, PANEL, 'wm-a'),
  ]
}
