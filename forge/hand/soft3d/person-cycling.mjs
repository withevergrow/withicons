// forge/hand/soft3d/person-cycling.mjs: a soft3d cyclist riding right: two even dark tyres with light rims, a slim red frame, and a clear rider on top in a yellow jersey and red helmet, leaning to the bars; replaces the thin dark rider merged into heavy teal rings. Roles: frame and helmet c1, tyres and shorts c2, rims c3, jersey accent.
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
const N = 'person-cycling'
const RED = v('c1', '#D7262E'), TYRE = v('c2', '#2B2B30'), RIM = v('c3', '#E4E6EA'), JER = v('accent', '#F5B818'), SKIN = v('tint', '#F7D4D5')
export default function render() {
  const n = [GRADS(), ...ground(12, 21.9, 10, 0.75)]
  // wheels: tyre tube, light rim, hub
  for (const x of [5.4, 18.6]) {
    const w = ell(x, 17.2, 3.7)
    n.push(...tube(w, TYRE, 1.5, 'wm-k', 0.35))
    n.push(S(ell(x, 17.2, 2.6), RIM, 0.45, 0.9))
    n.push(F(ell(x, 17.2, 0.75), RIM, 1), S(ell(x, 17.2, 0.75), SH, 0.3, 0.4))
  }
  // frame: rear triangle, down tube, top tube, fork, bars, seat
  n.push(...tube('M5.4 17.2L11.6 17.2L9.4 11.6L5.4 17.2M11.6 17.2L16.2 11.4M9.6 11.6L16 11.4M16.2 10.6L18.6 17.2', RED, 1.15, 'wm-k', 0.55))
  n.push(S('M8.2 10.9H10.8', TYRE, 1, 1), S('M15.6 9.6L17.6 9.4', TYRE, 1, 1))
  // rider: far leg, torso, arm, near leg, head with helmet
  n.push(...tube('M9.8 9.8L13.2 12.2L12.6 16.4', TYRE, 1.7, 'wm-k', 0.3))
  const BODY = U(tubeSet('M9.6 9.6L13.6 5.9', 3), tubeSet('M13.4 6.2L16.4 9.4', 1.5))
  n.push(...solid(BODY, JER, { dy: 0.45, rim: 0.32 }))
  n.push(S('M10.6 8.2L13.2 5.8', SN, 0.6, 0.6, 'wm-shine'))
  n.push(...tube('M9.8 10.2L13.6 13.6L11.6 17.2', TYRE, 1.9, 'wm-k', 0.3))
  n.push(...solid(ell(15.6, 4.2, 1.85), SKIN, { dy: 0.35, rim: 0.4 }))
  const HELM = 'M13.6 4C13.6 2.6 14.6 1.8 15.8 1.8C17 1.8 17.8 2.6 17.8 3.6H15.6Z'
  n.push(...solid(HELM, RED, { dy: 0.3, rim: 0.3 }))
  return done(n)
}
