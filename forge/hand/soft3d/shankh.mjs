// forge/hand/soft3d/shankh.mjs: a soft3d shankh: a cream conch lying on its side with a ribbed spiral crown at the left, a long body tapering to the right, and a flared lip opening on a pink mouth, replacing the generated yellow blob with a red swoosh.
const N = 'shankh'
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
const SHELL = v('c1', '#F6EBD7'), MOUTH = v('c2', '#F27BA5'), RIB = v('c3', '#C99A5B')
const SHELLD = 'M2 10.6C2.6 9.6 3.4 9.1 4.3 8.9C4.8 7.9 5.8 7.2 7 7C7.8 6 9 5.5 10.5 5.4C14 5.2 17.6 6.6 20 9C21 10 21.8 11.2 21.9 12.2C21 12.6 20.4 12.9 19.9 13.2C18.6 16.4 15.4 18.8 11.8 18.8C9.4 18.8 7.8 17.6 7 16.2C5.2 15.4 4.2 14 3.8 12.6C3 12.2 2.3 11.6 2 10.6Z'
const MOUTHD = 'M8.4 15.4C10.8 14 15.4 12.9 19.9 13.2C18.4 16 15.2 17.7 12 17.7C10.4 17.7 9.1 16.7 8.4 15.4Z'
export default function render() {
  return [
    ['defs', {}, [GLOSS,
      ['linearGradient', { id: gid(1), x1: 0.2, y1: 0, x2: 0.5, y2: 1 }, [stop(0, SH, 0.35), stop(0.55, SH, 0.05), stop(1, SN, 0.25)]]]],
    ...ground(12, 21.2, 9.6, 1.2),
    ...body(SHELLD, SHELL, { dy: 0.9, edge: 0.32 }),
    // the spiral crown: ribs wrapping the spire, ending in a curl at the tip
    ln('M4.3 8.9C4.9 10 4.8 11.6 3.8 12.6M7 7C7.9 9 7.8 12.5 6.4 15.2M10.5 5.4C11.6 8 11.4 11.4 9.8 14.2', RIB, 0.75, 0.85),
        // the knobbed shoulder
    ...[[13.6, 6], [16.5, 7]].map(([x, y]) => P(circ(x, y, 0.6), { fill: RIB, 'fill-opacity': 0.7 })),
    // the flared lip and the pink mouth inside it
    tone(mv(MOUTHD, 0, -0.5), SH, 0.2, 'wm-a'),
    P(MOUTHD, { fill: MOUTH }, 'wm-a'), P(MOUTHD, { fill: `url(#${gid(1)})` }, 'wm-a'),
    ln('M8.9 15.9C10.6 17.4 13.8 17.7 16.6 16.3', SN, 0.7, 0.8, 'wm-a'),
    ln('M11.2 6.3C13.8 6.2 16.2 7 18 8.2', SN, 0.8, 0.85, 'wm-shine'),
  ]
}
