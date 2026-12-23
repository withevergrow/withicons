// forge/hand/soft3d/cupid-bow.mjs — a soft3d cupid's bow: a golden recurve bow drawn back on the diagonal, its string
// pulled to the nock, and a straight arrow aimed at the upper right with pink fletching and a glossy red heart tip.
// Replaces the tilted golden tangle where the arrow was lost. Roles (golden-bow palette): bow c1, heart c2, fletching
// c3, shaft, grip and string c4. Motion: the bow wm-k (tilts about 9,15), the arrow wm-a (nudges up-right).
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
const N = 'cupid-bow'
const GOLD = v('c1', '#E8B53A'), HEART = v('c2', '#E0243B'), FLE = v('c3', '#FF9CB0'), WOOD = v('c4', '#8A5A1E')
// local frame: u along the arrow (toward the upper right), n across it (positive toward the lower right)
const O = [10.4, 13.6], A = [0.7071, -0.7071], Nn = [0.7071, 0.7071]
const P2 = (u, nn) => [O[0] + A[0] * u + Nn[0] * nn, O[1] + A[1] * u + Nn[1] * nn]
const q = (u, nn) => { const p = P2(u, nn); return `${f(p[0])} ${f(p[1])}` }
export default function render() {
  const n = [GRADS(), ...ground(11.8, 21.6, 8, 0.9)]
  // the string, pulled back to the nock
  n.push(S(`M${q(-2.4, -7.6)}L${q(-5.6, 0)}L${q(-2.4, 7.6)}`, WOOD, 0.45, 0.85))
  // the bow: a recurve tube, thicker at the grip
  const BOW = `M${q(-2.4, -7.6)}C${q(-1.2, -7.2)} ${q(-0.6, -6.6)} ${q(0.4, -5)}C${q(1.6, -3)} ${q(2, -1.6)} ${q(2, 0)}C${q(2, 1.6)} ${q(1.6, 3)} ${q(0.4, 5)}C${q(-0.6, 6.6)} ${q(-1.2, 7.2)} ${q(-2.4, 7.6)}`
  n.push(...tube(BOW, GOLD, 2, 'wm-k', 0.75))
  n.push(...tube(`M${q(1.9, -1.1)}L${q(1.9, 1.1)}`, WOOD, 2.2, 'wm-k', 0.4))
  for (const s of [-1, 1]) { const p = P2(-2.4, 7.6 * s); n.push(F(ell(p[0], p[1], 0.8), GOLD), F(ell(p[0], p[1], 0.8), url(0))) }
  // the arrow: shaft, fletching, heart tip
  n.push(...tube(`M${q(-6.6, 0)}L${q(7.4, 0)}`, WOOD, 1, 'wm-a', 0.5))
  for (const s of [-1, 1]) {
    const FL = `M${q(-3.6, 0.3 * s)}L${q(-5, 1.9 * s)}C${q(-5.6, 2.3 * s)} ${q(-6.6, 2.2 * s)} ${q(-7.3, 1.7 * s)}L${q(-6.2, 0.3 * s)}Z`
    n.push(...solid(FL, FLE, { dx: 0.15, dy: 0.3, g: 1, rim: 0.3, cls: 'wm-a' }))
  }
  // heart tip pointing along the arrow
  const c = P2(8.6, 0), H = (x, y) => { const p = P2(8.4 + y * 0.82, x * 0.82); return `${f(p[0])} ${f(p[1])}` }
  const HD = `M${H(0, 3.4)}C${H(-1.2, 2.3)} ${H(-3, 0.6)} ${H(-3, -0.9)}C${H(-3, -2.1)} ${H(-2.2, -2.8)} ${H(-1.3, -2.8)}C${H(-0.7, -2.8)} ${H(-0.2, -2.4)} ${H(0, -1.9)}` +
    `C${H(0.2, -2.4)} ${H(0.7, -2.8)} ${H(1.3, -2.8)}C${H(2.2, -2.8)} ${H(3, -2.1)} ${H(3, -0.9)}C${H(3, 0.6)} ${H(1.2, 2.3)} ${H(0, 3.4)}Z`
  n.push(...solid(HD, HEART, { dx: 0.25, dy: 0.45, rim: 0.25, cls: 'wm-a' }))
  n.push(F(ell(...P2(7.3, -1.4), 0.45), SN, 0.85, 'wm-shine'))
  return done(n)
}
