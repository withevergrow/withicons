// forge/hand/soft3d/user-plus.mjs: a whole soft3d person (glossy head sphere over pillowy shoulders) with a round green plus token standing in front of the lower-right corner.
const N = 'user-plus'
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const C1 = v('c1', '#3D7EE0'), C2 = v('c2', '#8CCBF2'), C3 = v('c3', '#3A404C'), C4 = v('c4', '#BFC7D2'), TINT = v('tint', '#EAF4FF'), ACC = v('accent', '#34B37A')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`, GL = `url(#${gid(1)})`
// the style's curvature light (upper left lit, lower right shaded) and the tinted glass of a lens
const DEFS = ['defs', {}, [
  ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: gid(1), x1: 0.15, y1: 0.1, x2: 0.85, y2: 0.95 }, [stop(0, TINT, 0.96), stop(0.55, C2, 0.82), stop(1, C2, 0.95)]],
]]
const toSet = s => typeof s === 'string' ? setOf(parsePath(s).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.03)
const pill = (a, b, w) => U(roundStrokeSet([a, b], w))
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// an arc of radius r around (cx, cy) from angle a0 to a1 (degrees, clockwise from +x)
const arc = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}` }
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': edge, 'stroke-linejoin': 'round' }, cls)] : []),
]
// a real magnifier: chunky glossy handle and silver collar, a coloured rim with depth, a tinted glass disc with a glossy highlight
const lens = (cx, cy, r, hl, cls = 'wm-k', rim = C1, s = r / 6.5) => {
  const u = Math.SQRT1_2, at = k => [cx + u * k, cy + u * k]
  return [
    ...body(pill(at(r + 1), at(r + hl), 3.2 * s), C3, { dy: 0.7 * s, cls }),
    ln(`M${f(at(r + 1.6)[0] + 0.7 * s * u)} ${f(at(r + 1.6)[1] - 0.7 * s * u)}L${f(at(r + hl - 0.7)[0] + 0.7 * s * u)} ${f(at(r + hl - 0.7)[1] - 0.7 * s * u)}`, SN, 0.7 * s, 0.45, 'wm-shine'),
    ...body(pill(at(r - 0.4), at(r + 1.3), 3.9 * s), C4, { dy: 0.6 * s, cls }),
    ...(rim === C1 ? [] : [tone(circ(cx + 0.4, cy + 0.9, r + 0.4), SH, 0.25, cls)]),
    ...body(circ(cx, cy, r), rim, { dy: 0.9 * s, cls }),
    P(circ(cx, cy, r - 1.45 * s), { fill: GL }, cls),
    ln(arc(cx, cy, r - 1.85 * s, 200, 330), SH, 0.8 * s, 0.2, cls),
    ln(arc(cx, cy, r - 2.5 * s, 190, 250), SN, 1.1 * s, 0.9, 'wm-shine'),
    P(circ(cx - (r - 2.5 * s) * 0.42, cy - (r - 2.5 * s) * 0.92, 0.55 * s), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'),
    ln(arc(cx, cy, r - 2.1 * s, 25, 70), SN, 0.7 * s, 0.45, 'wm-shine'),
    ln(arc(cx, cy, r - 0.55 * s, 195, 260), SN, 0.55 * s, 0.55, 'wm-shine'),
  ]
}
// a round 3D token (badge): soft shadow on what it sits on, a wall, glossy face
const token = (cx, cy, r, c, cls = 'wm-s') => [
  tone(circ(cx + 0.5, cy + 1.1, r + 0.3), SH, 0.22, cls),
  ...body(circ(cx, cy, r), c, { dy: 0.8, cls }),
  ln(arc(cx, cy, r - 0.7, 195, 255), SN, 0.6, 0.6, 'wm-shine'),
]
const BODY = 'M3.3 19.9C3.3 16.3 5.9 13.6 9.5 13.6C13.1 13.6 15.7 16.3 15.7 19.9C15.7 20.7 15.1 21.2 14.3 21.2H4.7C3.9 21.2 3.3 20.7 3.3 19.9Z'
export default function render() {
  const x = 17.7, y = 16.4
  return [DEFS, ...ground(11.5, 21.9, 9, 1.1),
    ...body(BODY, C1, { dy: 0.8 }),
    ln('M5.3 17.4C5.9 16 7.1 15.1 8.4 14.9', SN, 0.8, 0.55, 'wm-shine'),
    tone(oval(9.5, 13.4, 3.2, 0.9), SH, 0.25),
    ...body(circ(9.5, 7.6, 4.1), C1, { dy: 0.6 }),
    P(circ(8, 5.9, 0.9), { fill: SN, 'fill-opacity': 0.7 }, 'wm-shine'),
    ...token(x, y, 4.1, ACC),
    ln(`M${f(x - 1.9)} ${f(y + 0.3)}H${f(x + 1.9)}M${f(x)} ${f(y - 1.6)}V${f(y + 2.2)}`, SH, 1.6, 0.22, 'wm-s'),
    ln(`M${f(x - 1.9)} ${f(y)}H${f(x + 1.9)}M${f(x)} ${f(y - 1.9)}V${f(y + 1.9)}`, SN, 1.6, 1, 'wm-s'),
  ]
}
