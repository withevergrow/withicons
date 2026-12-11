// forge/hand/soft3d/flashlight.mjs: a soft3d torch tilted up to the right: a red cylindrical barrel with a dark switch, a flared silver head, a pale lens and a soft yellow light cone fanning out, replacing the generated cup-with-rays that read as a trophy.
const N = 'flashlight'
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
const BODY = v('c1', '#E5483F'), HEAD = v('c4', '#BFC7D2'), LIGHT = v('c2', '#F7C531'), DARK = v('c3', '#3A404C')
// local frame: x along the torch axis, y across it; rotated up to the right and placed on the grid
const A = -38 * Math.PI / 180, O = [9.7, 13.1], Z = 1.08
const T = (x, y) => [O[0] + Z * (x * Math.cos(A) - y * Math.sin(A)), O[1] + Z * (x * Math.sin(A) + y * Math.cos(A))]
const pt = (x, y) => T(x, y).map(f).join(' ')
const path = segs => segs.map(([c, ...xy]) => c === 'Z' ? 'Z' : c + xy.reduce((s, n, i) => i % 2 ? s : s.concat(pt(n, xy[i + 1])), []).join(' ')).join('')
const K = 0.5523
const ell = (cx, rx, ry) => path([['M', cx, -ry], ['C', cx + rx * K, -ry, cx + rx, -ry * K, cx + rx, 0], ['C', cx + rx, ry * K, cx + rx * K, ry, cx, ry],
  ['C', cx - rx * K, ry, cx - rx, ry * K, cx - rx, 0], ['C', cx - rx, -ry * K, cx - rx * K, -ry, cx, -ry], ['Z']])
const BARREL = path([['M', -7.6, -2.4], ['L', 1.2, -2.4], ['L', 1.2, 2.4], ['L', -7.6, 2.4], ['C', -8.5, 2.4, -9, 1.9, -9, 1], ['L', -9, -1], ['C', -9, -1.9, -8.5, -2.4, -7.6, -2.4], ['Z']])
const HEADP = path([['M', 0.6, -2.4], ['C', 2.2, -2.4, 2.6, -3.8, 4, -3.8], ['L', 5.6, -3.8], ['C', 6.1, -3.8, 6.4, -3.5, 6.4, -3], ['L', 6.4, 3], ['C', 6.4, 3.5, 6.1, 3.8, 5.6, 3.8], ['L', 4, 3.8], ['C', 2.6, 3.8, 2.2, 2.4, 0.6, 2.4], ['Z']])
const BEAM = path([['M', 6.6, -2.9], ['L', 11.6, -5.4], ['C', 12.7, -3.2, 12.7, 3.2, 11.6, 5.4], ['L', 6.6, 2.9], ['Z']])
const [b0, b1] = [T(6.6, 0), T(12.4, 0)]
export default function render() {
  return [
    ['defs', {}, [GLOSS,
      ['linearGradient', { id: gid(1), gradientUnits: 'userSpaceOnUse', x1: f(b0[0]), y1: f(b0[1]), x2: f(b1[0]), y2: f(b1[1]) }, [stop(0, LIGHT, 0.9), stop(0.55, LIGHT, 0.4), stop(1, LIGHT, 0)]]]],
    ...ground(9.5, 21.7, 8, 1.1),
    // the light cone, fading out from the lens
    P(BEAM, { fill: `url(#${gid(1)})` }, 'wm-s'),
    // the barrel with its grip grooves and switch
    ...body(BARREL, BODY, { dy: 0.8 }),
    ln(path([['M', -8, -1.3], ['L', 0.6, -1.3]]), SN, 0.7, 0.6, 'wm-shine'),
    ln(path([['M', -7.6, 1.7], ['L', 0.6, 1.7]]), SH, 0.6, 0.3),
    ln(path([['M', -6.6, -2], ['L', -6.6, 2]]) + path([['M', -5.4, -2], ['L', -5.4, 2]]), SH, 0.45, 0.28),
    ...body(path([['M', -3.6, -3.1], ['L', -1.4, -3.1], ['L', -1.4, -2], ['L', -3.6, -2], ['Z']]), DARK, { dy: 0 }),
    // the flared head and its lens
    ...body(HEADP, HEAD, { dy: 0.8, edge: 0.3 }),
    ln(path([['M', 2.4, -2.9], ['C', 3, -3.3, 3.5, -3.3, 4.2, -3.3], ['L', 5.6, -3.3]]), SN, 0.7, 0.85, 'wm-shine'),
    P(ell(6.4, 0.9, 3.2), { fill: LIGHT }, 'wm-k'),
    P(ell(6.4, 0.9, 3.2), { fill: G }, 'wm-k'),
    P(ell(6.5, 0.5, 1.8), { fill: SN, 'fill-opacity': 0.75 }, 'wm-s'),
  ]
}
