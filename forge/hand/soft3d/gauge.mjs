// forge/hand/soft3d/gauge.mjs: a soft3d dial gauge: a blue semicircular case with a lit cream face, a green-amber-red scale band, dark ticks, and a red needle on a round pivot, replacing the generated red half disc that read as a pie wedge.
const N = 'gauge'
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
const RIM = v('c1', '#3D7EE0'), FACE = v('c2', '#F3E7D3'), NEEDLE = v('accent', '#E5483F'), DARK = v('c3', '#3A404C')
const GO = v('c4', '#4FB463'), MID = v('tint', '#F5A524')
const CX = 12, CY = 14
const at = (r, deg) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)]
const arc = (r, a0, a1) => { const p = at(r, a0), q = at(r, a1); return `M${f(p[0])} ${f(p[1])}A${r} ${r} 0 0 1 ${f(q[0])} ${f(q[1])}` }
const CASE = `M2 ${CY}A10 10 0 0 1 22 ${CY}V16.4C22 17.5 21.1 18.4 20 18.4H4C2.9 18.4 2 17.5 2 16.4Z`
const FACED = `M3.8 ${CY}A8.2 8.2 0 0 1 20.2 ${CY}V15.6C20.2 16.2 19.8 16.6 19.2 16.6H4.8C4.2 16.6 3.8 16.2 3.8 15.6Z`
const ticks = Array.from({ length: 9 }, (_, i) => { const a = 180 + i * 22.5, r0 = i % 2 ? 5.15 : 4.6, p = at(r0, a), q = at(5.75, a); return `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}` }).join('')
const tip = at(5.9, 308), b1 = at(0.8, 218), b2 = at(0.8, 38), tail = at(1.6, 128)
const NEEDLED = `M${f(tip[0])} ${f(tip[1])}L${f(b2[0])} ${f(b2[1])}Q${f(tail[0])} ${f(tail[1])} ${f(b1[0])} ${f(b1[1])}Z`
export default function render() {
  return [
    ['defs', {}, [GLOSS,
      // the face: brightest in the middle, sinking into the rim at its edge
      ['radialGradient', { id: gid(1), cx: 0.5, cy: 0.85, r: 0.75 }, [stop(0, SN, 0.55), stop(0.6, SN, 0.1), stop(0.85, SH, 0.04), stop(1, SH, 0.22)]]]],
    ...ground(12, 21, 10.2, 1.3),
    // the case and the lit face set into it
    ...body(CASE, RIM, { dy: 1 }),
    ln(arc(9.35, 196, 262), SN, 0.7, 0.7, 'wm-shine'),
    tone(mv(FACED, 0, -0.35), SH, 0.35),
    P(FACED, { fill: FACE }), P(FACED, { fill: `url(#${gid(1)})` }),
    // the scale band: safe, warning, danger
    ln(arc(6.9, 182, 238), GO, 1.4, 1, 'wm-deco', 'butt'),
    ln(arc(6.9, 240, 298), MID, 1.4, 1, 'wm-deco', 'butt'),
    ln(arc(6.9, 300, 358), NEEDLE, 1.4, 1, 'wm-deco', 'butt'),
    ln(ticks, DARK, 0.7, 0.85),
    // the needle and its pivot
    tone(mv(NEEDLED, 0.2, 0.35), SH, 0.25, 'wm-a'),
    P(NEEDLED, { fill: NEEDLE }, 'wm-a'), P(NEEDLED, { fill: G }, 'wm-a'),
    ...body(circ(CX, CY, 1.35), DARK, { dy: 0, cls: 'wm-a' }),
    P(circ(CX - 0.4, CY - 0.4, 0.4), { fill: SN, 'fill-opacity': 0.7 }, 'wm-a'),
  ]
}
