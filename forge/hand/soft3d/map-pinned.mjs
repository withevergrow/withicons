// forge/hand/soft3d/map-pinned.mjs: a soft3d map pin: a glossy red teardrop pin with a white centre standing on a folded paper map slab with zigzag folds, a blue river and a green park; replaces the cream pin on a cream plate. Roles: pin c1, paper c2, park c3, river c4.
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
const N = 'map-pinned'
const RED = v('c1', '#E53935'), PAPER = v('c2', '#F4E9C8'), PARK = v('c3', '#7CB86A'), RIVER = v('c4', '#6FB3E0')
export default function render() {
  const n = [GRADS(), ...ground(12, 22, 10, 0.7)]
  // the folded map: four panels, alternating in light
  const X = [2, 7, 12, 17, 22], T = [13.4, 12, 13.4, 12, 13.4], B = 7
  const panel = i => `M${X[i]} ${T[i]}L${X[i + 1]} ${T[i + 1]}V${T[i + 1] + B}L${X[i]} ${T[i] + B}Z`
  const MAP = X.slice(0, 4).map((_, i) => panel(i)).join('')
  n.push(F(mv(U(MAP), 0.2, 0.6), PAPER), F(mv(U(MAP), 0.2, 0.6), SH, 0.38))
  for (let i = 0; i < 4; i++) {
    n.push(F(panel(i), PAPER), F(panel(i), url(1)))
    if (i % 2) n.push(F(panel(i), SH, 0.14))
  }
  n.push(S(U(MAP), SH, 0.4, 0.3))
  // park and river printed on the paper
  n.push(F('M2.9 16.2L6.1 15.6V18.8L2.9 19.4Z', PARK, 0.9))
  n.push(S('M7.6 19L10.2 16.4L13 18.2L16.2 15.4L18 16.6L21.4 14.8', RIVER, 0.9, 0.95))
  // the pin
  const PIN = 'M12 16.6C10.6 14.4 7 11.2 7 7.6C7 4.8 9.2 2.6 12 2.6C14.8 2.6 17 4.8 17 7.6C17 11.2 13.4 14.4 12 16.6Z'
  n.push(F(ell(12.2, 16.7, 1.6, 0.5), SH, 0.3, 'wm-a'))
  n.push(...solid(PIN, RED, { dx: 0.3, dy: 0.5, cls: 'wm-a' }))
  n.push(...solid(ell(12, 7.6, 1.9), PAPER, { dx: -0.15, dy: -0.25, dark: 0.3, rim: 0.2, cls: 'wm-a' }))
  n.push(S('M8.6 6.4A3.6 3.6 0 0 1 10.6 4', SN, 0.7, 0.8, 'wm-shine'))
  return done(n)
}
