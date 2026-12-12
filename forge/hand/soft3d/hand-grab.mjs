// forge/hand/soft3d/hand-grab.mjs: a soft3d closed fist seen from the back: four rounded knuckle tiles side by side with creases, a thumb folded across the front with its nail, and a sleeve cuff at the wrist; replaces the teal mitten blob. Roles: skin c1, creases c4, cuff c2.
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
const N = 'hand-grab'
const SKIN = v('c1', '#F2C29B'), DEEP = v('c4', '#C98563'), CUFF = v('c2', '#E59A7A'), NAIL = v('c3', '#FFE3CF')
const FX = [4.6, 8.15, 11.7, 15.25]
const FY = [6.4, 5.2, 5.6, 7]
export default function render() {
  const n = [GRADS(), ...ground(12, 21.9, 7.4, 0.8)]
  // cuff
  n.push(...solid(rr(7, 17.4, 10.2, 4.2, 1.4), CUFF, { g: 1 }))
  n.push(S('M8 19.5H16.2', SH, 0.45, 0.2))
  // fist: the back of the hand and four curled fingers
  const FIST = U(rr(4.6, 8.6, 14.4, 10, 3.6), ...FX.map((x, i) => rr(x, FY[i], 3.4, 8, 1.7)))
  n.push(...solid(FIST, SKIN, { dy: 0.7 }))
  // creases between fingers
  n.push(S(FX.slice(1).map((x, i) => `M${f(x)} ${f(Math.max(FY[i], FY[i + 1]) + 1.4)}V12.6`).join(''), DEEP, 0.55, 0.75))
  // knuckle highlights
  n.push(S(FX.map((x, i) => `M${f(x + 0.9)} ${f(FY[i] + 1.4)}Q${f(x + 1.6)} ${f(FY[i] + 0.7)} ${f(x + 2.4)} ${f(FY[i] + 1.2)}`).join(''), SN, 0.55, 0.65, 'wm-shine'))
  // thumb folded across the front
  const TH = 'M3.4 14.4C3.4 13.1 4.4 12.4 5.6 12.4H12.6C14 12.4 14.8 13.3 14.8 14.4C14.8 15.6 14 16.4 12.6 16.4H6.4C4.6 16.4 3.4 15.6 3.4 14.4Z'
  n.push(F(mv(TH, 0.2, 0.5), SH, 0.22))
  n.push(...solid(TH, SKIN, { dx: 0, dy: 0.45, rim: 0.4 }))
  n.push(F(rr(11.2, 12.95, 2.8, 2.3, 1), NAIL, 0.95), S(rr(11.2, 12.95, 2.8, 2.3, 1), DEEP, 0.35, 0.6))
  n.push(S('M5.2 13.4H10', SN, 0.5, 0.6, 'wm-shine'))
  return done(n)
}
