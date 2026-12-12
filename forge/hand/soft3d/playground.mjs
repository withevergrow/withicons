// forge/hand/soft3d/playground.mjs: a soft3d playground slide: a blue ladder with three rungs climbing to a platform with a hand rail, and a thick red slide curving down to the right and running out flat, replacing the generated tangle of red strokes that read as a boot.
const N = 'playground'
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
const SLIDE = v('c1', '#E5483F'), FRAME = v('c2', '#3D7EE0')
const bez = (p0, p1, p2, p3, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]) })
const LANE = [...bez([10.6, 8.2], [14.6, 8.2], [14.2, 18.4], [18.8, 18.4]), [21.2, 18.4]]
const SLIDED = setD(pill(LANE, 2.9), 0.03)
const RAILS = U(pill([[4.2, 20.2], [4.2, 4.2]], 1.6), pill([[9, 20.2], [9, 4.2]], 1.6))
const RUNGS = U(pill([[4.4, 16.4], [8.8, 16.4]], 1.3), pill([[4.4, 12.6], [8.8, 12.6]], 1.3))
const DECK = rr(3.4, 7.6, 8.6, 2, 0.9)
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(12, 21.4, 10, 1.2),
    // the leg under the slide's run-out
    ln('M16.6 17.4V20.2', FRAME, 1.4),
    // ladder: rails rising into the hand rail, rungs and the platform
    ...body(RUNGS, FRAME, { dy: 0.5 }),
    ...body(RAILS, FRAME, { dy: 0.6 }),
    ln('M3.85 5V19.2M8.65 5V19.2', SN, 0.5, 0.55, 'wm-shine'),
    ...body(DECK, FRAME, { dy: 0.7 }),
    ln('M4.4 8.2H11', SN, 0.5, 0.6, 'wm-shine'),
    // the slide
    ...body(SLIDED, SLIDE, { dy: 0.9 }),
    ln(LANE.slice(1, -1).map((p, i) => (i ? 'L' : 'M') + f(p[0] - 0.1) + ' ' + f(p[1] - 0.6)).join(''), SN, 0.6, 0.6, 'wm-shine'),
  ]
}
