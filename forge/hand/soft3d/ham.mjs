// forge/hand/soft3d/ham.mjs — a soft3d ham leg on the diagonal: a plump body in a glossy caramel rind, its big end cut
// to show a pink face ringed with cream fat, narrowing to a fat collar and a clean white bone with two knuckles at the
// upper right. Replaces the pink lumpy shape with a lattice that read as a blob. Roles (roast-ham palette): cut meat
// c1, fat c2, rind c3, bone c4. Motion: the joint wm-k (rocks from the bone end), the bone wm-a (wiggles at 15.5,8.5).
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
const N = 'ham'
const MEAT = v('c1', '#EF8790'), FAT = v('c2', '#FCEBD9'), RIND = v('c3', '#C9663F'), BONE = v('c4', '#F3E9DC')
// local frame: x along the ham toward the bone (upper right), y across it
const O = [11.4, 13.2], T = -40 * Math.PI / 180, ax = [Math.cos(T), Math.sin(T)], nx = [-ax[1], ax[0]]
const at = (x, y) => [O[0] + ax[0] * x + nx[0] * y, O[1] + ax[1] * x + nx[1] * y]
const pd = ps => 'M' + ps.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z'
// the hull of two circles on the axis (x1, r1) and (x2, r2)
const capsule = (x1, r1, x2, r2, k = 28) => {
  const al = Math.acos((r1 - r2) / (x2 - x1)), pts = []
  for (let i = 0; i <= k; i++) { const t = al + (2 * Math.PI - 2 * al) * i / k; pts.push(at(x1 + r1 * Math.cos(t), r1 * Math.sin(t))) }
  for (let i = 0; i <= 10; i++) { const t = -al + 2 * al * i / 10; pts.push(at(x2 + r2 * Math.cos(t), r2 * Math.sin(t))) }
  return pts
}
// an ellipse in the local frame
const oval = (x, y, rx, ry, k = 36) => Array.from({ length: k }, (_, i) => { const t = 2 * Math.PI * i / k; return at(x + rx * Math.cos(t), y + ry * Math.sin(t)) })
export default function render() {
  const n = [GRADS(), ...ground(11.8, 21.2, 8.8, 1)]
  // the bone with its two knuckles, then the fat collar where it leaves the meat
  const k1 = at(10.2, -1.05), k2 = at(10.2, 1.05)
  const BN = pd([at(6, -1), at(10, -0.9), at(10, 0.9), at(6, 1)]) + ell(k1[0], k1[1], 1.3) + ell(k2[0], k2[1], 1.3)
  n.push(...solid(BN, BONE, { dx: 0.25, dy: 0.45, rim: 0.24, cls: 'wm-a' }))
  n.push(F(ell(k1[0] - 0.35, k1[1] - 0.35, 0.4), SN, 0.9, 'wm-a'))
  const COL = pd(capsule(5.3, 2.3, 6.6, 1.7, 16))
  n.push(...solid(COL, FAT, { dx: 0.2, dy: 0.4, rim: 0.3, cls: 'wm-a' }))
  // the rind body
  const BODY = pd(capsule(-2.6, 6.1, 5.4, 2.2))
  n.push(...solid(BODY, RIND, { dx: 0.4, dy: 0.6, rim: 0.25 }))
  // soft scoring across the rind
  for (const x of [0.8, 3]) { const a = at(x, -5 + x * 0.45), b = at(x + 0.6, 5.2 - x * 0.45), c = at(x + 1.2, 0)
    n.push(S(`M${f(a[0])} ${f(a[1])}Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}`, SH, 0.45, 0.16)) }
  // the cut face: fat ring, pink meat, grain
  const FACE = pd(oval(-5.1, 0, 2.9, 5.9)), MEATF = pd(oval(-5, 0.15, 2.25, 4.9))
  n.push(F(FACE, FAT), F(FACE, url(1)), S(FACE, SH, 0.35, 0.22))
  n.push(F(MEATF, MEAT), F(MEATF, url(1)))
  const g1 = at(-5.6, -2.4), g2 = at(-4.3, -0.4), g3 = at(-5.4, 1.6), g4 = at(-4.4, 3)
  n.push(S(`M${f(g1[0])} ${f(g1[1])}Q${f(g2[0])} ${f(g2[1])} ${f(g3[0])} ${f(g3[1])}`, SN, 0.4, 0.45))
  n.push(F(ell(g4[0], g4[1], 0.45), FAT, 0.9))
  // gloss on the rind
  const h1 = at(-1.6, -5.4), h2 = at(2, -4.4), h3 = at(4.6, -2.3)
  n.push(S(`M${f(h1[0])} ${f(h1[1])}Q${f(h2[0])} ${f(h2[1])} ${f(h3[0])} ${f(h3[1])}`, SN, 0.7, 0.75, 'wm-shine'))
  n.push(F(ell(...at(-0.3, -3.6), 0.5), SN, 0.8, 'wm-shine'))
  return done(n)
}
