// forge/hand/soft3d/paint-roller.mjs: a soft 3D paint roller: an amber cylinder lying across the top (round end cap on the right), a silver bent frame down from its axle, and a blue grip below.
const N = 'paint-roller'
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
const ROLL = v('c1', '#F5A524'), FRAME = v('c2', '#BFC7D2'), GRIP = v('c3', '#3D7EE0')
const CYL = 'M5 2.8H18.6V9.6H5A2.2 3.4 0 0 1 5 2.8Z'
export default function render() {
  const cyl = `url(#${gid(1)})`
  return [
    ['defs', {}, [GLOSS, ['linearGradient', { id: gid(1), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.5), stop(0.3, SN, 0.12), stop(0.55, SH, 0), stop(1, SH, 0.34)]]]],
    ...ground(12, 22, 6.5, 0.9),
    // the bent frame: out of the axle, down, back under the roller, down to the grip
    ln('M18.8 6.2H20.6V11.6H12V14.2', FRAME, 1.4),
    ln('M20.1 6.8V11', SN, 0.4, 0.6, 'wm-shine'),
    // roller cylinder
    P(CYL, { fill: ROLL }), P(CYL, { fill: cyl }),
    ln('M4.2 4C6.5 3.7 12 3.7 17.8 3.75', SN, 0.7, 0.75, 'wm-shine'),
    ln('M5 8.4H18', SH, 0.45, 0.2),
    // end cap with the axle
    P(oval(18.6, 6.2, 1.3, 3.4), { fill: ROLL }), tone(oval(18.6, 6.2, 1.3, 3.4), SH, 0.3),
    tone(oval(18.6, 6.2, 0.9, 2.7), SN, 0.25),
    P(oval(18.7, 6.2, 0.55, 0.65), { fill: FRAME }),
    // grip: a ferrule and a soft handle
    ...body(rr(10.9, 13.6, 2.2, 1.5, 0.4), FRAME, { dy: 0 }),
    ...body(rr(10.3, 14.8, 3.4, 6.6, 1.6), GRIP, { dy: 0.6 }),
    ln('M11.4 15.9V19.8', SN, 0.5, 0.55, 'wm-shine'),
  ]
}
