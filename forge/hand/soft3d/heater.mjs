// forge/hand/soft3d/heater.mjs: a clean soft3d oil radiator: four glossy orange fins on a dark pipe with two little feet, and three red heat waves rising above it, replacing the generated muddy cluster of fins, stripes and steam.
const N = 'heater'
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
const FIN = v('c1', '#F28A2E'), HEAT = v('accent', '#E5483F'), DARK = v('c3', '#3A404C')
const XS = [2.6, 7.45, 12.3, 17.15], W = 4.25, Y0 = 8.6, H = 10.6
const wave = x => `M${x} 7Q${f(x - 1.25)} 5.85 ${x} 4.7Q${f(x + 1.25)} 3.55 ${x} 2.4`
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(12, 21.5, 10, 1.2),
    // feet and the pipe that joins the fins
    ...body(rr(4.2, 18.6, 2.4, 2.6, 0.8), DARK, { dy: 0 }),
    ...body(rr(17.4, 18.6, 2.4, 2.6, 0.8), DARK, { dy: 0 }),
    ...body(rr(3.2, 16, 17.6, 2.2, 1.1), DARK, { dy: 0 }),
    // the four fins
    ...XS.flatMap(x => [
      ...body(rr(x, Y0, W, H, 2.1), FIN, { dy: 0.9 }),
      ln(`M${f(x + 1.15)} ${f(Y0 + 2.3)}V${f(Y0 + H - 2.6)}`, SN, 0.8, 0.6, 'wm-shine'),
      ln(`M${f(x + W - 0.6)} ${f(Y0 + 2.4)}V${f(Y0 + H - 1.6)}`, SH, 0.6, 0.2),
    ]),
    // heat waves rising
    ...[7.2, 12, 16.8].flatMap(x => [
      ln(mv(wave(x), 0.15, 0.25), SH, 1.5, 0.18, 'wm-s'),
      ln(wave(x), HEAT, 1.5, 1, 'wm-s'),
      ln(`M${f(x - 0.5)} 6.1Q${f(x - 0.8)} 5.75 ${f(x - 0.55)} 5.3`, SN, 0.5, 0.6, 'wm-s'),
    ]),
  ]
}
