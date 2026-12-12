// forge/hand/soft3d/volcano.mjs: a soft3d volcano: a brown cone with a notched crater lip and a glowing lava pool, red-orange lava streaks running down the flanks, and grey smoke puffs with sparks rising from the top; replaces the orange triangle with teal drips. Roles: rock c1, lava c2, glow c3, dark rock c4, smoke tint.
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
const N = 'volcano'
const ROCK = v('c1', '#7B5646'), LAVA = v('c2', '#F2541B'), GLOW = v('c3', '#FFB020'), SMOKE = v('tint', '#D6D0CD')
export default function render() {
  const n = [GRADS(), ...ground(12, 21.9, 10.4, 0.75)]
  // smoke and sparks (rise)
  const PUFF = U(ell(10.2, 5.2, 1.7), ell(12.4, 3.8, 2.1), ell(14.6, 5, 1.6))
  n.push(...solid(PUFF, SMOKE, { cls: 'wm-a', dy: 0.35, rim: 0.32 }))
  n.push(F(ell(7.4, 4.8, 0.55) + ell(17.2, 3.2, 0.5) + ell(16.4, 6.8, 0.4), GLOW, 1, 'wm-a'))
  // the cone with a notched crater
  const CONE = 'M2.6 20.6L8.8 9.2Q9.3 8.3 10.1 8.6L11 9.1L12 8.4L13 9.1L13.9 8.6Q14.7 8.3 15.2 9.2L21.4 20.6Q21.8 21.4 20.9 21.4H3.1Q2.2 21.4 2.6 20.6Z'
  n.push(...solid(CONE, ROCK, { dx: 0.3, dy: 0.4, g: 1 }))
  n.push(F('M15.2 9.2L21.4 20.6Q21.8 21.4 20.9 21.4H16.4Q16.6 15 14.6 9.6Z', SH, 0.16))
  // lava pool in the crater
  n.push(F(ell(12, 9.3, 2.6, 0.8), LAVA), F(ell(12, 9.2, 1.6, 0.45), GLOW))
  // lava streaks
  n.push(S('M10.2 9.6C10.2 11.4 8.8 12 8.9 13.6C9 15 7.6 15.6 7.4 17', LAVA, 1.3, 1))
  n.push(S('M13.6 9.6C13.4 11.6 15 12.4 14.8 14.2C14.6 15.6 15.8 16.4 15.6 18.6', LAVA, 1.3, 1))
  n.push(S('M10.1 10.2C10 11.4 9.2 12 9.2 13.2M13.7 10.4C13.7 11.8 14.8 12.6 14.7 13.8', GLOW, 0.5, 0.9))
  n.push(S('M8.4 11.4L5.2 17.4', SN, 0.6, 0.35, 'wm-shine'))
  return done(n)
}
