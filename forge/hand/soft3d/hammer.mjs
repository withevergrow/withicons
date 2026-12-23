// forge/hand/soft3d/hammer.mjs — a soft3d claw hammer on the diagonal, centred: a tapered wooden handle rising from the
// lower left with a darker grip, and a steel block head set square across its top, a flat striking face to the upper
// left and a split claw curling back to the lower right. Replaces the flat grey head at an odd angle that read as a
// pickaxe. Roles (steel-and-oak palette): head c1, handle c2, dark steel c3, grip c4. Motion: the whole hammer wm-k
// (rocks and taps about the grip at 5.4,19.3).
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
const N = 'hammer'
const STEEL = v('c1', '#A3ACB7'), WOOD = v('c2', '#C68B59'), DARK = v('c3', '#5A626B'), GRIP = v('c4', '#8E5A34')
// local frame: u up the handle from its end, n across it (positive toward the claw, lower right)
const O = [4.6, 20.6], A = [0.7071, -0.7071], Nn = [0.7071, 0.7071]
const q = (u, n) => `${f(O[0] + A[0] * u + Nn[0] * n)} ${f(O[1] + A[1] * u + Nn[1] * n)}`
const HANDLE = `M${q(0, -1.25)}L${q(15.5, -0.85)}L${q(15.5, 0.85)}L${q(0, 1.25)}C${q(-0.8, 1.25)} ${q(-0.8, -1.25)} ${q(0, -1.25)}Z`
const GRIPD = `M${q(0, -1.35)}L${q(5.6, -1.2)}L${q(5.6, 1.2)}L${q(0, 1.35)}C${q(-0.85, 1.35)} ${q(-0.85, -1.35)} ${q(0, -1.35)}Z`
// the block: neck, striking face to n<0, body over the handle, claw to n>0
const HEAD = `M${q(15.3, -4.3)}C${q(15.3, -5.1)} ${q(15.5, -5.5)} ${q(16, -5.5)}L${q(18.4, -5.5)}C${q(18.9, -5.5)} ${q(19.1, -5.1)} ${q(19.1, -4.3)}` +
  `L${q(18.7, -3.7)}L${q(18.8, -3.4)}L${q(18.8, 0.9)}C${q(18.7, 3.4)} ${q(17.4, 5.5)} ${q(14.9, 6.7)}C${q(15.6, 5.2)} ${q(15.9, 3.4)} ${q(15.6, 2.1)}` +
  `L${q(15.6, -3.4)}L${q(15.7, -3.7)}Z`
export default function render() {
  const n = [GRADS(), ...ground(11.6, 21.4, 8, 0.95)]
  n.push(...solid(HANDLE, WOOD, { dx: 0.25, dy: 0.45, g: 1, rim: 0.22 }))
  n.push(...solid(GRIPD, GRIP, { dx: 0.25, dy: 0.45, g: 1, rim: 0.22 }))
  n.push(S(`M${q(1.6, -0.7)}L${q(5, -0.65)}M${q(6.6, -0.5)}L${q(14, -0.4)}`, SN, 0.45, 0.6, 'wm-shine'))
  n.push(S(`M${q(5.6, -1.15)}L${q(5.6, 1.15)}`, SH, 0.4, 0.3))
  n.push(...solid(HEAD, STEEL, { dx: 0.4, dy: 0.6, rim: 0.3 }))
  // the striking face's bevel ring and the claw's split
  n.push(S(`M${q(15.5, -4.1)}L${q(18.9, -4.1)}`, DARK, 0.45, 0.5))
  n.push(S(`M${q(17.2, 1.6)}C${q(17.4, 3)} ${q(16.9, 4.2)} ${q(16.2, 5.2)}`, DARK, 0.45, 0.6))
    // lit upper edge of the head
  n.push(S(`M${q(16.2, -3.2)}L${q(16.2, 1.2)}M${q(15.9, -4.9)}L${q(18.5, -4.9)}`, SN, 0.5, 0.8, 'wm-shine'))
  return done(n)
}
