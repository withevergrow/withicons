// forge/hand/soft3d/hand-helping.mjs: a soft3d helping hand: an open hand held palm-up from a sleeve cuff, three separated fingers reaching right and the thumb raised, offering a glossy red heart that floats above the palm; replaces the flat teal wedge. Roles: skin c1, creases c4, cuff c2, heart accent.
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
const N = 'hand-helping'
const SKIN = v('c1', '#F2C29B'), DEEP = v('c4', '#C97B5A'), CUFF = v('c2', '#E39C77'), HEART = v('accent', '#EE5A6C')
export default function render() {
  const n = [GRADS(), ...ground(12, 21.9, 9.6, 0.8)]
  // heart above the palm
  const H = 'M13.6 10.2C11.2 8.6 9.4 7.2 9.4 5.2C9.4 3.8 10.4 2.8 11.6 2.8C12.5 2.8 13.2 3.3 13.6 4C14 3.3 14.7 2.8 15.6 2.8C16.8 2.8 17.8 3.8 17.8 5.2C17.8 7.2 16 8.6 13.6 10.2Z'
  n.push(...solid(H, HEART, { dx: 0.25, dy: 0.5, cls: 'wm-a' }))
  n.push(S('M10.6 4.6Q10.9 3.8 11.7 3.7', SN, 0.6, 0.8, 'wm-shine'))
  // the hand: palm, three fingers, raised thumb
  const HAND = U(rr(4.2, 13, 9.6, 6.8, 2.8),
    tubeSet('M12 14.2L20.6 13.8', 2.2), tubeSet('M12 16.4L21.2 16.3', 2.2), tubeSet('M11.6 18.5L19.8 18.6', 2),
    tubeSet('M7.4 14.6C8.6 13.6 9.4 12.4 9.6 10.8', 2.4))
  n.push(...solid(HAND, SKIN, { dy: 0.65 }))
  // finger gaps and palm crease
  n.push(S('M14.2 15.3L21.4 15.15M13.8 17.45L20.6 17.45', DEEP, 0.5, 0.85))
  n.push(S('M8.8 13.6C9.8 14.6 11 15 12.4 15', DEEP, 0.4, 0.5))
  n.push(S('M13 13.4L19.6 13.1M8.9 11.2L8.4 12.8', SN, 0.5, 0.7, 'wm-shine'))
  // cuff
  n.push(...solid(rr(1.6, 12.4, 3.8, 8.2, 1.3), CUFF, { g: 1 }))
  n.push(S('M3.5 13.6V19.4', SN, 0.5, 0.4, 'wm-shine'))
  return done(n)
}
