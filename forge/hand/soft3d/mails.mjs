// forge/hand/soft3d/mails.mjs: two soft3d envelopes stacked: a smaller one set back and up to the right, a larger one in front, both amber with folded flaps, replacing the generated envelope with a floating bracket.
const N = 'mails'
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
import { intersectSets } from '../../kernel/bool.mjs'
const PAPER = v('c1', '#F5A524'), FLAP = v('c2', '#FFD27A')
const env = (x, y, w, h, cls, back) => {
  const BOX = rr(x, y, w, h, 1.3), mx = x + w / 2, my = y + h * 0.56
  const FL = `M${f(x + 0.7)} ${f(y + 0.6)}L${f(mx)} ${f(my)}L${f(x + w - 0.7)} ${f(y + 0.6)}Z`
  return [
    ...body(BOX, PAPER, { dy: 0.8, cls }),
    ...(back ? [tone(BOX, SH, 0.16, cls)] : []),
    // the lower folds, then the top flap
    ln(`M${f(x + 0.9)} ${f(y + h - 0.9)}L${f(mx - 1.6)} ${f(my - 0.4)}M${f(x + w - 0.9)} ${f(y + h - 0.9)}L${f(mx + 1.6)} ${f(my - 0.4)}`, SH, 0.6, 0.22, cls),
    tone(mv(FL, 0, 0.45), SH, 0.22, cls),
    P(FL, { fill: FLAP, 'stroke-linejoin': 'round' }, cls),
    P(FL, { fill: G }, cls),
    ln(`M${f(x + 1.4)} ${f(y + 0.9)}H${f(x + w - 1.4)}`, SN, 0.7, 0.6, cls === 'wm-k' ? 'wm-shine' : cls),
  ]
}
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(11.5, 21.2, 9.8, 1.2),
    ...env(7.4, 2.8, 14.2, 9.8, 'wm-a', true),
    // the front envelope's occlusion on the one behind
    tone(setD(intersectSets(toSet(rr(2.8, 7.5, 16.6, 11.8, 1.3)), toSet(rr(7.4, 2.8, 14.2, 10.6, 1.3))), 0.03), SH, 0.24, 'wm-a'),
    ...env(2.4, 8.2, 16.6, 11.8, 'wm-k', false),
  ]
}
