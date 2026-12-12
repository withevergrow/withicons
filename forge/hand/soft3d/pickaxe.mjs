// forge/hand/soft3d/pickaxe.mjs: a soft3d pickaxe: a straight wooden handle rising diagonally from the lower left into a silver collar, topped by a curved double-pointed steel head, replacing the generated teal crescent that read as an umbrella.
const N = 'pickaxe'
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
const WOOD = v('c2', '#B8763E'), STEEL = v('c1', '#BFC7D2'), DARK = v('c3', '#6B3F2A')
const HANDLE = setD(pill([[4.3, 19.7], [15.4, 8.6]], 2.4), 0.03)
const GRIP = setD(pill([[4.3, 19.7], [7.2, 16.8]], 2.75), 0.03)
const HEAD = 'M6.8 4.6C10 3 14 3.2 17.4 6.6C20.8 10 21 14 19.4 17.2C19.2 14.6 17.4 11.9 15.6 10.4L13.6 8.4C12.1 6.6 9.4 4.8 6.8 4.6Z'
const COLLAR = setD(pill([[14.2, 9.8], [16.6, 7.4]], 3.4), 0.03)
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(11.5, 21.5, 9.4, 1.2),
    ...body(HANDLE, WOOD, { dy: 0.7, cls: 'wm-k' }),
    ln('M5.3 17.9L14.4 8.8', SN, 0.6, 0.45, 'wm-shine'),
    ...body(GRIP, DARK, { dy: 0 }),
    ln('M5.1 18.1L6.8 16.4', SN, 0.5, 0.35, 'wm-shine'),
    ...body(HEAD, STEEL, { dy: 0.9, edge: 0.32 }),
    ln('M8.2 4.6C11.2 3.8 14.4 4.4 16.9 6.9', SN, 0.8, 0.9, 'wm-shine'),
    ln('M19.5 10.6C19.8 12.2 19.8 13.9 19.4 15.3', SH, 0.6, 0.25),
    ...body(COLLAR, v('c4', '#8F99A8'), { dy: 0.5, edge: 0.3 }),
    ln('M14.3 8.7L15.5 7.5', SN, 0.6, 0.7, 'wm-shine'),
  ]
}
