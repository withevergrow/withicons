// forge/hand/soft3d/lighthouse.mjs: a soft3d lighthouse: a tapered tower banded white and red on a rock base, a dark gallery rail, a glowing yellow lamp room under a red domed cap, and two light rays fanning out from the lamp; replaces the orange cone with floating slats. Roles: white c1, red c2, lamp c3, rock and rail c4.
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
const N = 'lighthouse'
const WH = v('c1', '#EDE8DE'), RED = v('c2', '#D0312D'), LAMP = v('c3', '#F6C744'), NAVY = v('c4', '#2E5C8A')
export default function render() {
  const g = GRADS()
  g[2].push(['linearGradient', { id: id(2), x1: 1, y1: 0, x2: 0, y2: 0 }, [stop(0, LAMP, 1), stop(1, LAMP, 0.7)]], ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, LAMP, 1), stop(1, LAMP, 0.7)]])
  const n = [g, ...ground(12, 22, 8.6, 0.7)]
  // light rays from the lamp room (flicker)
  n.push(F('M9.4 6.3L1.8 4.4Q1.2 4.3 1.2 4.9V8Q1.2 8.6 1.8 8.5L9.4 7.5Z', url(2), 1, 'wm-s'))
  n.push(F('M14.6 6.3L22.2 4.4Q22.8 4.3 22.8 4.9V8Q22.8 8.6 22.2 8.5L14.6 7.5Z', url(3), 1, 'wm-s'))
  n.push(F('M9.4 6.3L1.8 4.4Q1.2 4.3 1.2 4.9V8Q1.2 8.6 1.8 8.5L9.4 7.5ZM14.6 6.3L22.2 4.4Q22.8 4.3 22.8 4.9V8Q22.8 8.6 22.2 8.5L14.6 7.5Z', SN, 0.35, 'wm-s'))
  // rock base
  n.push(...solid(rr(4.6, 19.2, 14.8, 2.8, 1.3), NAVY, { g: 1, dy: 0.4 }))
  // tower with bands
  const TOWER = 'M9.4 9.6H14.6L16.6 19.6H7.4Z'
  const tx = (y, l) => l ? 9.4 - (y - 9.6) * 0.2 : 14.6 + (y - 9.6) * 0.2
  const band = (y0, y1) => `M${f(tx(y0, 1))} ${y0}H${f(tx(y0, 0))}L${f(tx(y1, 0))} ${y1}H${f(tx(y1, 1))}Z`
  n.push(F(mv(TOWER, 0.3, 0.4), SH, 0.25))
  n.push(F(TOWER, WH), F(band(11.4, 13.4), RED), F(band(15.4, 17.4), RED), F(TOWER, url(1)), S(TOWER, SH, 0.4, 0.3))
  n.push(S('M10.4 10.8L9.2 18.4', SN, 0.6, 0.55, 'wm-shine'))
  // door
  n.push(F('M11 19.6V17.6Q11 16.6 12 16.6Q13 16.6 13 17.6V19.6Z', NAVY), F('M11 19.6V17.6Q11 16.6 12 16.6Q13 16.6 13 17.6V19.6Z', SH, 0.3))
  // gallery rail
  n.push(...solid(rr(8, 8.6, 8, 1.6, 0.6), NAVY, { dy: 0.3, rim: 0.2 }))
  // lamp room: glowing glass with a mullion
  n.push(F(rr(9.6, 5.2, 4.8, 3.6, 0.6), LAMP, 1, 'wm-s'), F(rr(9.6, 5.2, 4.8, 3.6, 0.6), url(0), 1, 'wm-s'), S(rr(9.6, 5.2, 4.8, 3.6, 0.6), NAVY, 0.5, 0.9, 'wm-s'))
  n.push(S('M12 5.4V8.6', NAVY, 0.5, 0.9, 'wm-s'))
  // red dome cap
  const CAP = 'M8.8 5.6C8.8 3.6 10.2 2.2 12 2.2C13.8 2.2 15.2 3.6 15.2 5.6Z'
  n.push(...solid(CAP, RED, { dy: 0.35 }))
  n.push(F(ell(12, 1.8, 0.6), NAVY), S('M10 4.4Q10.6 3.2 11.6 2.9', SN, 0.6, 0.7, 'wm-shine'))
  return done(n)
}
