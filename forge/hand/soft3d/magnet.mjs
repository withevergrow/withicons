// forge/hand/soft3d/magnet.mjs: a soft3d horseshoe magnet standing open end up: a thick glossy red U with a clear gap, and two silver pole tips banded off from the red, replacing the generated plain blue U that read as a mug handle.
const N = 'magnet'
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: lit at the upper left, shaded toward the lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
// union of closed shapes (path strings or region sets) -> one outline
const toSet = s => typeof s === 'string' ? setOf(parsePath(s).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.03)
const pill = (pts, w) => roundStrokeSet(pts, w)
// shift absolute path data
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// soft contact shadow on the floor
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall (thickness) dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dy = 0.8, cls = 'wm-k', g = G, edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
  ...(edge ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': edge, 'stroke-linejoin': 'round' }, cls)] : []),
]
const RED = v('c1', '#E5483F'), POLE = v('c4', '#E3E8EE'), DARK = v('c3', '#3A404C')
const UD = 'M3.5 4.5C3.5 3.95 3.95 3.5 4.5 3.5H8C8.55 3.5 9 3.95 9 4.5V12A3 3 0 0 0 15 12V4.5C15 3.95 15.45 3.5 16 3.5H19.5C20.05 3.5 20.5 3.95 20.5 4.5V12A8.5 8.5 0 0 1 3.5 12Z'
const tipD = x => `M${x} 8.2V4.5C${x} 3.95 ${f(x + 0.45)} 3.5 ${f(x + 1)} 3.5H${f(x + 4.5)}C${f(x + 5.05)} 3.5 ${f(x + 5.5)} 3.95 ${f(x + 5.5)} 4.5V8.2Z`
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(12, 21.6, 8.8, 1.2),
    ...body(UD, RED, { dy: 1 }),
    // the pole tips, banded off from the red
    ...[3.5, 15].flatMap(x => [
      ...body(tipD(x), POLE, { dy: 0 }),
      P(tipD(x), { fill: 'none', stroke: DARK, 'stroke-width': 0.5, 'stroke-opacity': 0.3 }),
      ln(`M${f(x + 0.3)} 8.45H${f(x + 5.2)}`, SH, 0.6, 0.4),
      ln(`M${f(x + 1.1)} 4.4V7.2`, SN, 0.8, 0.9, 'wm-shine'),
    ]),
    // lit edges on the red and the darker inner curve
    ln('M4.6 9.4V12A7.4 7.4 0 0 0 7 17.4', SN, 0.8, 0.6, 'wm-shine'),
    ln('M16.1 9.4V12', SN, 0.8, 0.45, 'wm-shine'),
    ln('M9.4 13.4A3.4 3.4 0 0 0 14.6 13.4', SH, 0.6, 0.3),
  ]
}
