// forge/hand/soft3d/whale.mjs: a soft3d whale swimming right: a round blue body with a pale belly, a raised two-lobed tail fluke, a small flipper, an eye and a smile, and a separate light-blue water spout above the blowhole; replaces the orange blob with a merged spout. Roles: body c1, belly c2, spout c3, flipper c4.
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
const N = 'whale'
const BODY = v('c1', '#3F6FA6'), BELLY = v('c2', '#CFE3F2'), SPOUT = v('c3', '#7FC8F8'), DEEP = v('c4', '#1E3F66'), INK = v('ink', '#0B1A2E')
export default function render() {
  const n = [GRADS(), ...ground(12.4, 21.9, 9.4, 0.75)]
  // spout (rises)
  n.push(...tube('M17 7V4.6M17 4.8C16.4 3.2 15 2.6 13.8 3.2M17 4.8C17.6 3.2 19 2.6 20.2 3.2', SPOUT, 1.2, 'wm-s', 0.7))
  n.push(F(ell(13.4, 4.6, 0.6) + ell(20.6, 4.6, 0.6), SPOUT, 1, 'wm-s'))
  // body with tail stalk and fluke
  const B = U('M21.8 13.6C21.8 17 18.6 19.4 14 19.4C9.6 19.4 6.6 17.2 4.8 13.6L4 12C4.8 11.6 5.6 11.8 6.2 12.4C8.2 13.6 10 9.8 14.6 8.6C18.6 7.6 21.8 9.8 21.8 13.6Z',
    'M4.6 12.8C3 12.2 1.4 10.4 1.2 8C2.8 8.4 3.8 9.2 4.6 10.4C5.2 9 6 8 7.2 7.4C7.2 9.8 6.2 11.8 4.6 12.8Z')
  n.push(...solid(B, BODY, { dy: 0.6 }))
  // belly with ribs
  const BL = 'M7.4 16.2C9.6 18.2 12 19 14.4 19C18 19 20.6 17.6 21.4 15.4C17.8 16.8 12 17 7.4 16.2Z'
  n.push(F(BL, BELLY), F(BL, url(1)))
  // flipper
  n.push(...solid('M12.4 16.4C12 17.8 11 18.8 9.8 19.2C10.4 18 11 17 11.2 16.2Z', DEEP, { dx: 0.15, dy: 0.25, rim: 0.2 }))
  // eye and smile
  n.push(F(ell(17.8, 13.2, 0.75, 0.85), INK), F(ell(18, 12.95, 0.25), SN, 1, 'wm-shine'))
  n.push(S('M19.4 15.1C20.2 15 20.9 14.6 21.3 14', INK, 0.45, 0.7))
  n.push(S('M11.2 11.2C12.6 10 14.4 9.4 16.2 9.4', SN, 0.7, 0.6, 'wm-shine'))
  return done(n)
}
