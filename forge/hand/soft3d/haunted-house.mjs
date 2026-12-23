// forge/hand/soft3d/haunted-house.mjs — a soft3d haunted house: a big pale moon behind a gabled house with a dark
// overhanging roof and a crooked chimney, a glowing round attic window, two lit windows and an arched door. Replaces
// the grey slab with a crescent stuck on the roof that turned to mush at 24px. Roles (moonlit-manor palette): roof c1,
// moon and lit windows c2, door c3, walls c4. Motion: the house wm-k (breathes, shivers), the moon wm-s (twinkles at 19.5,4).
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
const N = 'haunted-house'
const ROOF = v('c1', '#4A3F5E'), GLOW = v('c2', '#F7CF4F'), DOOR = v('c3', '#2B2438'), WALL = v('c4', '#9C8DB8')
export default function render() {
  const n = [GRADS(), ...ground(12.2, 21.3, 9.4, 0.95)]
  // the moon behind the roof
  n.push(F(ell(18.2, 5.6, 4.4), GLOW, 0.22, 'wm-s'), ...solid(ell(18.2, 5.6, 3.5), GLOW, { dx: 0, dy: 0, rim: 0.18, cls: 'wm-s' }))
  n.push(F(ell(19.4, 6.6, 0.7), SH, 0.12, 'wm-s'), F(ell(17.1, 4.5, 0.45), SH, 0.1, 'wm-s'))
  // crooked chimney
  n.push(...solid('M6.4 4.6L8.8 4.2L9.2 8.6L6.6 9.2Z', ROOF, { dx: 0.25, dy: 0.4, g: 1 }))
  // walls
  n.push(...solid(rr(4.8, 11, 14.4, 9.8, 0.9), WALL, { dx: 0.4, dy: 0.5, g: 1 }))
  n.push(F('M4.8 11H19.2V12.8H4.8Z', SH, 0.2))
  // the gabled roof with deep eaves
  const RF = 'M12 2.6C12.4 2.6 12.7 2.8 13 3.1L21.1 11.1C21.6 11.6 21.3 12.6 20.5 12.6H3.5C2.7 12.6 2.4 11.6 2.9 11.1L11 3.1C11.3 2.8 11.6 2.6 12 2.6Z'
  n.push(...solid(RF, ROOF, { dx: 0.35, dy: 0.55, rim: 0.3 }))
  n.push(S('M3.6 11.2L11.4 3.6', SN, 0.55, 0.45, 'wm-shine'))
  // round attic window, glowing
  n.push(F(ell(12, 8.8, 2.2), DOOR), F(ell(12, 8.8, 1.6), GLOW), S('M12 7.2V10.4M10.4 8.8H13.6', DOOR, 0.45))
  // two lit windows
  for (const x of [6.4, 15.2]) {
    n.push(F(rr(x, 13.6, 2.6, 2.8, 0.4), DOOR), F(rr(x + 0.35, 13.95, 1.9, 2.1, 0.25), GLOW))
    n.push(S(`M${f(x + 1.3)} 14V16M${f(x + 0.4)} 15H${f(x + 2.2)}`, DOOR, 0.4))
  }
  // arched door
  n.push(...solid('M10 20.8V16C10 14.9 10.9 14 12 14C13.1 14 14 14.9 14 16V20.8Z', DOOR, { dx: 0, dy: 0, g: 1, rim: 0 }))
  n.push(F(ell(13.2, 17.8, 0.3), GLOW))
  n.push(S('M5.8 12.4V19.8', SN, 0.5, 0.35, 'wm-shine'))
  return done(n)
}
