// forge/hand/soft3d/handshake.mjs — a soft3d handshake: two hands meeting from blue and mustard sleeves, the right
// hand's four fingers wrapping down over the left hand with clear creases, the left thumb lying across the top, two
// different skin tones. Replaces the merged red-and-tan blob with no fingers or cuffs. Roles (warm-skin palette): front
// hand c1, left sleeve c2, back hand c3, right sleeve c4. Motion: the clasp wm-k (pumps about 12,12.5).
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
const N = 'handshake'
// the clasp, drawn in a 24-unit design space and placed by M(x, y) = [ox + (x - 12) k, oy + (y - 13.2) k]
const clasp = (ox, oy, k, C) => {
  const M = (x, y) => `${f(ox + (x - 12) * k)} ${f(oy + (y - 13.2) * k)}`
  const R = (x, y, w, h, r) => rr(ox + (x - 12) * k, oy + (y - 13.2) * k, w * k, h * k, r * k)
  const L = (...pts) => 'M' + pts.map(p => M(...p)).join('L')
  const T = (d, w) => tubeSet(d, w * k)
  const out = []
  // sleeves
  out.push(...solid(R(1, 9.4, 4.2, 8, 1.3), C.sa, { dx: 0.25, dy: 0.5, g: 1 }))
  out.push(...solid(R(18.8, 9.4, 4.2, 8, 1.3), C.sb, { dx: 0.25, dy: 0.5, g: 1 }))
  // the left hand's palm behind, reaching right
  out.push(...solid(U(R(4.6, 10.2, 9.6, 6.6, 3)), C.ka, { dx: 0.25, dy: 0.5 }))
  // the right hand: palm from the right sleeve and four fingers wrapping down over the left hand
  const FG = [[[13.6, 11.2], [7.6, 11.1]], [[13.6, 13], [7.2, 13.1]], [[13.6, 14.8], [7.5, 15]], [[13.6, 16.4], [8.6, 16.4]]]
  const RH = U(R(11.6, 9.6, 8, 7.6, 3.2), ...FG.map(([a, b], i) => T(L(a, b), i === 3 ? 1.6 : 1.85)))
  out.push(...solid(RH, C.kb, { dx: 0.3, dy: 0.55 }))
  out.push(S(L([7.4, 12.05], [12.6, 12.05]) + L([7.2, 13.95], [12.6, 13.95]) + L([7.9, 15.7], [12.6, 15.7]), C.crease, 0.45 * k, 0.75))
  out.push(S(L([8.6, 10.6], [12.4, 10.5]), SN, 0.45 * k, 0.6, 'wm-shine'))
  // the left hand's thumb lying over the top
  const TH = U(T(L([8.2, 11.2], [12.8, 9.7]), 2.2))
  out.push(...solid(TH, C.ka, { dx: 0.2, dy: 0.45 }))
  out.push(F(rr(ox + (11.3 - 12) * k, oy + (9.2 - 13.2) * k, 1.6 * k, 1.1 * k, 0.5 * k), SN, 0.45, 'wm-shine'), S(L([9, 10.3], [10.8, 9.7]), SN, 0.4 * k, 0.7, 'wm-shine'))
  // cuff seams
  out.push(S(L([4.4, 10], [4.4, 16.8]) + L([19.6, 10], [19.6, 16.8]), SH, 0.4 * k, 0.25))
  return out
}
export default function render() {
  const n = [GRADS(), ...ground(12, 20.6, 9.6, 0.9)]
  n.push(...clasp(12, 13.2, 1, { sa: v('c2', '#3E6CC4'), sb: v('c4', '#EFAE3A'), ka: v('c3', '#C98B62'), kb: v('c1', '#F4C9A2'), crease: v('c3', '#C98B62') }))
  return done(n)
}
