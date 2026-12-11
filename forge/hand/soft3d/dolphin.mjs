// forge/hand/soft3d/dolphin.mjs: a soft3d dolphin leaping right over a wave: a blue-grey arched body with a pale belly, a pointed beak, a swept-back dorsal fin, a pectoral flipper and a two-lobed tail fluke; replaces the flat orange curve. Roles: body c1, belly c2, fins c3, water c4.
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
const N = 'dolphin'
const BODY = v('c1', '#7F9CB3'), BELLY = v('c2', '#DCE6EE'), FIN = v('c3', '#4C6A82'), SEA = v('c4', '#7FD3E6'), INK = v('ink', '#14202A')
export default function render() {
  const n = [GRADS()]
  // wave below
  const W = 'M1.4 20.2Q3.1 18.8 4.8 20.2T8.2 20.2T11.6 20.2T15 20.2T18.4 20.2T22.6 20.2V21.2Q22.6 22.2 21.6 22.2H2.4Q1.4 22.2 1.4 21.2Z'
  n.push(F(W, SEA, 1, 'wm-deco'), F(W, url(1), 1, 'wm-deco'))
  // dorsal fin and far fluke behind the body
  n.push(...solid('M9.4 7C9.4 5.2 8.8 4 7.8 3.2C10.4 3.2 12.4 4.6 13.4 6.4Z', FIN, { dx: 0.2, dy: 0.35, rim: 0.25 }))
  // body: an arc from the tail stalk up and over to the beak
  const B = U('M21.8 14.6C20.4 14 19.4 13 18.8 11.8C17.4 8.4 14.6 6 11 6C7.4 6 5 8.8 4.6 13.2L4.4 15.4L6.6 15.6L6.8 13.6C7.2 11 8.8 9.6 11 9.6C13.8 9.6 16 11.4 17.4 13.4C18.6 14.8 20.2 15.2 21.8 14.6Z',
    'M5.4 14.4C4 15.8 2.6 16.4 1.6 16.4C2.6 17.4 4.2 17.6 5.4 17C5.8 18.2 6.6 19.2 7.8 19.6C7.8 17.8 7.2 15.8 6.2 14.6Z')
  n.push(...solid(B, BODY, { dy: 0.55 }))
  // pale belly along the inner curve
  const BL = 'M6.4 14.6L6.6 13.4C7 10.8 8.8 9.4 11 9.4C13.8 9.4 16 11.2 17.4 13.2C18.4 14.4 19.6 14.9 20.8 14.8C19.2 15.4 17.8 15.2 16.6 14.2C15.2 12.6 13.4 11.2 11 11.2C9 11.2 7.6 12.4 7.2 14.6Z'
  n.push(F(BL, BELLY), F(BL, url(1)))
  // flipper
  n.push(...solid('M14.4 11.4C14.6 12.8 14.2 14 13.2 15C13 13.8 12.8 12.6 13 11.2Z', FIN, { dx: 0.15, dy: 0.25, rim: 0.25 }))
  // eye and mouth line
  n.push(F(ell(17.4, 10.6, 0.6, 0.65), INK), F(ell(17.55, 10.42, 0.2), SN, 1, 'wm-shine'))
  n.push(S('M19.2 13.4C19.8 13.9 20.6 14.3 21.4 14.4', INK, 0.4, 0.6))
  n.push(S('M7 9.2C8 7.6 9.6 6.9 11.4 6.9', SN, 0.7, 0.7, 'wm-shine'))
  return done(n)
}
