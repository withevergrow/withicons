// forge/hand/soft3d/dices.mjs — a soft3d pair of dice tumbling: a red die in front showing five big white pips with
// one on its lit top, and an orange die behind it, turned the other way, showing three; each cube has a pale top face,
// a shaded right side and rounded edges. Replaces the overlapping flat squares with tiny pips. Roles: front die c1,
// back die c4, pips c2. Motion: both dice wm-k (rock, spin).
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, differenceSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z` }
// region sets: union of closed paths / round tubes along a centreline
const toSet = s => typeof s === 'string' ? setOf(parsePath(s).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.05)
const MINUS = (a, ...b) => setD(differenceSets(unionSets([toSet(a)]), unionSets(b.map(toSet))), 0.05)
const tubeSet = (d, w) => roundStrokeSet(parsePath(d)[0].pts, w)
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped to the lower right), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0.3, dy = 0.6, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// a round tube: contact shade, body, dark lower core, lit ridge
const tube = (d, c, w, cls = 'wm-k', shine = 0.6) => [S(mv(d, 0.25, 0.4), SH, w + 0.2, 0.2, cls), S(d, c, w, 1, cls), S(mv(d, 0.18, 0.28), SH, w * 0.42, 0.22, cls), S(mv(d, -0.16, -0.26), SN, w * 0.26, shine, 'wm-shine')]
const N = 'dices'
const RED = v('c1', '#E63946'), ORG = v('c4', '#F29A1F'), PIP = v('c2', '#FFFFFF')
// a rounded square's outline points, turned by rot degrees
const sqPts = (cx, cy, s, r, rot) => {
  const h = s / 2, a = rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), pts = []
  for (const [qx, qy, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]])
    for (let k = 0; k <= 4; k++) {
      const t = (a0 + k * 22.5) * Math.PI / 180, x = qx * (h - r) + r * Math.cos(t), y = qy * (h - r) + r * Math.sin(t)
      pts.push([cx + x * ca - y * sa, cy + x * sa + y * ca])
    }
  return pts
}
const hull = ps => {
  const p = [...ps].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lo = [], up = []
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q) }
  for (const q of p.reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q) }
  return [...lo.slice(0, -1), ...up.slice(0, -1)]
}
const pd = ps => 'M' + ps.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z'
// a die: the extruded body (side tone), its lit top band, the front face, pips on the front (local -1..1 grid) and one on top
const die = (cx, cy, s, rot, D, col, pips, top) => {
  const r = s * 0.2, F0 = sqPts(cx, cy, s, r, rot), sh = F0.map(p => [p[0] + D[0], p[1] + D[1]])
  const a = rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), at = (x, y) => [cx + x * ca - y * sa, cy + x * sa + y * ca]
  const upper = F0.filter((p, i) => i >= 8 && i <= 19 && ((p[0] - cx) * sa - (p[1] - cy) * ca) > s / 2 - r - 0.01)
  const out = [F(pd(hull([...F0, ...sh]).map(p => [p[0] + 0.15, p[1] + 0.35])), SH, 0.18), F(pd(hull([...F0, ...sh])), col), F(pd(hull([...F0, ...sh])), SH, 0.36)]
  const T = hull([...upper, ...upper.map(p => [p[0] + D[0], p[1] + D[1]])])
  out.push(F(pd(T), col), F(pd(T), SN, 0.42))
  const face = pd(F0)
  out.push(F(face, col), F(face, url(1)), S(face, SH, 0.35, 0.25))
  out.push(S('M' + F0.slice(7, 13).map(p => `${f(p[0])} ${f(p[1])}`).join('L'), SN, 0.45, 0.55, 'wm-shine'))
  const pr = s * 0.095, g = s * 0.27
  for (const [x, y] of pips) { const [px, py] = at(x * g, y * g); out.push(F(ell(px + 0.12, py + 0.2, pr), SH, 0.3), F(ell(px, py, pr), PIP)) }
  if (top) { const c = at(0, -s / 2); out.push(F(ell(c[0] + D[0] / 2, c[1] + D[1] / 2, pr * 1.05, pr * 0.62), PIP)) }
  return out
}
export default function render() {
  const n = [GRADS(), ...ground(12.4, 20.9, 9.4, 1)]
  n.push(...die(16.2, 9.4, 7.8, 14, [1.7, -1.9], ORG, [[-1, -1], [0, 0], [1, 1]], false))
  n.push(...die(8.5, 14.9, 9.4, -8, [2.1, -2.1], RED, [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], true))
  return done(n)
}
