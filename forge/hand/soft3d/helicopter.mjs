// forge/hand/soft3d/helicopter.mjs: a side-view soft3d helicopter facing left: a round red cabin with a big blue bubble cockpit, a tapering tail boom with a fin, a wide grey rotor on its mast and a pair of skids, replacing the generated vague teal body with a tilted rotor.
const N = 'helicopter'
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
const HULL = v('c1', '#E5483F'), GLASS = v('tint', '#A9D8F2'), METAL = v('c4', '#8F99A8'), DARK = v('c3', '#3A404C')
const CABIN = 'M3.6 12.2C3.6 8.8 6.2 6.6 9.6 6.6H12.4C15.3 6.6 16.8 8.7 16.8 11.3C16.8 14 15 15.8 12.2 15.8H7.6C5.2 15.8 3.6 14.4 3.6 12.2Z'
const BOOM = 'M14.6 8.3L20.4 9.3C21.2 9.45 21.2 10.85 20.4 11L14.6 12.6Z'
const FIN = 'M19.1 10.2L19.9 6.2C20 5.6 20.4 5.4 21 5.5C21.6 5.6 21.9 6 21.8 6.6L21.2 10.4Z'
const HULLD = U(CABIN, BOOM, FIN)
const WIN = 'M4.5 11.4C4.7 9.2 6.5 7.6 9 7.6H10.2V11.9H5C4.7 11.9 4.5 11.7 4.5 11.4Z'
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(11, 21.4, 9, 1.2),
    // skids
    ln('M7.4 15.6L6.9 18.6M13.2 15.6L13.7 18.6', METAL, 1.2),
    ln('M2.9 17.4C3.1 18.5 3.8 18.9 4.9 18.9H16.9', METAL, 1.5, 1, 'wm-k'),
    ln('M3.4 17.9C3.8 18.4 4.3 18.5 5 18.5H16.4', SN, 0.5, 0.35, 'wm-shine'),
    // mast and rotor
    ...body(rr(10.3, 3.8, 1.9, 3.4, 0.6), DARK, { dy: 0 }),
    ...body(rr(2.2, 2.6, 18.6, 1.5, 0.75), METAL, { dy: 0.6 }),
    ln('M3.2 3.05H19.6', SN, 0.5, 0.6, 'wm-shine'),
    ...body(circ(11.25, 3.35, 1.05), DARK, { dy: 0 }),
    // the hull, boom and fin in one piece
    ...body(HULLD, HULL, { dy: 0.9 }),
    ln('M11.4 7.25H12.4C13.9 7.25 15 7.9 15.6 8.9', SN, 0.7, 0.6, 'wm-shine'),
    ln('M15.2 13.9C14.5 14.7 13.5 15.2 12.2 15.2H8.5', SH, 0.6, 0.3),
    // the bubble cockpit
    P(WIN, { fill: GLASS }), P(WIN, { fill: G }),
    P(WIN, { fill: 'none', stroke: DARK, 'stroke-width': 0.5, 'stroke-opacity': 0.35 }),
    ln('M5.7 10.2C6 9.1 7 8.4 8.2 8.3', SN, 0.7, 0.9, 'wm-shine'),
    // a door line and the tail rotor hub
    ln('M12.6 8.6V13.4', SH, 0.5, 0.25),
    ...body(circ(20.85, 8.1, 0.75), DARK, { dy: 0 }),
  ]
}
