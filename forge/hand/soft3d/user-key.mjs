// forge/hand/soft3d/user-key.mjs: a soft3d person with a chunky golden key (round bow with a hole, shaft and two teeth) lying across the lower-right corner on a light halo.
const N = 'user-key'
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: upper left lit, lower right shaded
const DEFS = ['defs', {}, [
  ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
]]
const toSet = s => typeof s === 'string' ? setOf(parsePath(s).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.03)
const pill = (a, b, w) => U(roundStrokeSet([a, b], w))
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/gi, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c.toUpperCase() + n.map((x, i) => { c = c.toUpperCase(); return f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)) }).join(' ')
})
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// an arc of radius r around (cx, cy) from angle a0 to a1 (degrees, clockwise from +x)
const arc = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}` }
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light and a thin contact rim
const body = (d, c, { dy = 0.8, cls = 'wm-k', edge = 0.3 } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.45, 'stroke-opacity': edge, 'stroke-linejoin': 'round' }, cls)] : []),
]
// a soft person: pillowy shoulders under a glossy head sphere
const person = (cx, top, s, c, cls = 'wm-k', bot = 0, round = false) => {
  const hr = 3.7 * s, hy = top + hr, by = hy + hr + 1.3 * s, bw = 6.4 * s, bb = bot || by + 7.4 * s
  const B = round ? `M${f(cx - bw)} ${f(bb - 1.2 * s)}C${f(cx - bw)} ${f(by + 2.2 * s)} ${f(cx - bw * 0.55)} ${f(by)} ${f(cx)} ${f(by)}C${f(cx + bw * 0.55)} ${f(by)} ${f(cx + bw)} ${f(by + 2.2 * s)} ${f(cx + bw)} ${f(bb - 1.2 * s)}C${f(cx + bw)} ${f(bb - 0.4 * s)} ${f(cx + bw - 0.5 * s)} ${f(bb)} ${f(cx + bw - 1.2 * s)} ${f(bb)}H${f(cx - bw + 1.2 * s)}C${f(cx - bw + 0.5 * s)} ${f(bb)} ${f(cx - bw)} ${f(bb - 0.4 * s)} ${f(cx - bw)} ${f(bb - 1.2 * s)}Z` : `M${f(cx - bw)} ${f(bb - 1.3 * s)}C${f(cx - bw)} ${f(by + 1.4 * s)} ${f(cx - bw * 0.62)} ${f(by)} ${f(cx)} ${f(by)}C${f(cx + bw * 0.62)} ${f(by)} ${f(cx + bw)} ${f(by + 1.4 * s)} ${f(cx + bw)} ${f(bb - 1.3 * s)}C${f(cx + bw)} ${f(bb - 0.5 * s)} ${f(cx + bw - 0.6 * s)} ${f(bb)} ${f(cx + bw - 1.4 * s)} ${f(bb)}H${f(cx - bw + 1.4 * s)}C${f(cx - bw + 0.6 * s)} ${f(bb)} ${f(cx - bw)} ${f(bb - 0.5 * s)} ${f(cx - bw)} ${f(bb - 1.3 * s)}Z`
  return [
    ...body(B, c, { dy: 0.8 * s, cls }),
    ln(`M${f(cx - bw + 1.9 * s)} ${f(by + 3.6 * s)}C${f(cx - bw + 2.6 * s)} ${f(by + 2 * s)} ${f(cx - 2.6 * s)} ${f(by + 1.1 * s)} ${f(cx - 1.2 * s)} ${f(by + 0.9 * s)}`, SN, 0.8 * s, 0.5, 'wm-shine'),
    tone(oval(cx, by - 0.15 * s, hr * 0.8, 0.8 * s), SH, 0.25, cls),
    ...body(circ(cx, hy, hr), c, { dy: 0.6 * s, cls }),
    P(circ(cx - hr * 0.4, hy - hr * 0.45, 0.8 * s), { fill: SN, 'fill-opacity': 0.7 }, 'wm-shine'),
  ]
}
// a round 3D token (badge) with a light halo that keeps it clear of what it sits on
const token = (cx, cy, r, c, cls = 'wm-s') => [
  tone(circ(cx + 0.45, cy + 0.85, r + 0.4), SH, 0.16, cls),
  tone(circ(cx, cy, r + 0.6), SN, 0.92, cls),
  ...body(circ(cx, cy, r), c, { dy: 0.7, cls, edge: 0 }),
  ln(arc(cx, cy, r - 0.7, 195, 255), SN, 0.6, 0.6, 'wm-shine'),
]
const C1 = v('c1', '#3D7EE0'), C2 = v('c2', '#F2B230')
export default function render() {
  const bx = 14.6, by = 17.2
  const KEY = U(circ(bx, by, 2.9), pill([bx + 2, by], [21.4, by], 2), pill([19.3, by], [19.3, by + 2.5], 1.5), pill([21.2, by], [21.2, by + 2.1], 1.5))
  return [DEFS, ...ground(11.5, 21.9, 9.6, 1.1),
    ...person(9, 3.4, 1.02, C1, 'wm-k', 20.8),
    P(KEY, { fill: 'none', stroke: SN, 'stroke-width': 1.5, 'stroke-opacity': 0.92, 'stroke-linejoin': 'round' }, 'wm-s'),
    tone(mv(KEY, 0.35, 0.9), SH, 0.16, 'wm-s'),
    ...body(KEY, C2, { dy: 0.7, cls: 'wm-s', edge: 0.3 }),
    tone(circ(bx, by, 1.05), SH, 0.55, 'wm-s'),
    ln(arc(bx, by, 1.05, 20, 120), SN, 0.45, 0.6, 'wm-s'),
    ln(arc(bx, by, 2.15, 190, 260), SN, 0.6, 0.7, 'wm-shine'),
    ln(`M${f(bx + 3.4)} ${f(by - 0.5)}H${f(20.6)}`, SN, 0.5, 0.55, 'wm-shine'),
  ]
}
