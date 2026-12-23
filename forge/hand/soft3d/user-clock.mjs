// forge/hand/soft3d/user-clock.mjs: a whole soft3d person with a small amber-rimmed clock standing in front of the lower right corner.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { intersectSets, setOf } from '../../kernel/bool.mjs'
const N = 'user-clock'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// an arc of radius r around (cx, cy) from angle a0 to a1 (degrees, clockwise from +x)
const arc = (cx, cy, r, a0, a1) => {
  const p = a => `${f(cx + r * Math.cos(a * Math.PI / 180))} ${f(cy + r * Math.sin(a * Math.PI / 180))}`
  return `M${p(a0)}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p(a1)}`
}
const toSet = s => typeof s === 'string' ? setOf(parsePath(s, 0.08).map(p => p.pts)) : s
const INT = (a, b) => setD(intersectSets(toSet(a), toSet(b)), 0.012)
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
// keep only the gradients the drawing uses
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.75, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// the family person: a glossy head sphere over pillowy shoulders, always whole
const person = (hx, hy, hr, x0, x1, y0, c, { bot = 21.2, round = false, cls = 'wm-k' } = {}) => {
  const m = (x0 + x1) / 2, w = (x1 - x0) / 2, h = bot - y0, y = k => f(y0 + h * k), k = round ? 0.72 : 0.55
  const B = `M${f(x0)} ${y(0.83)}C${f(x0)} ${y(round ? 0.24 : 0.34)} ${f(m - w * k)} ${f(y0)} ${f(m)} ${f(y0)}C${f(m + w * k)} ${f(y0)} ${f(x1)} ${y(round ? 0.24 : 0.34)} ${f(x1)} ${y(0.83)}C${f(x1)} ${y(0.93)} ${f(x1 - w * 0.1)} ${f(bot)} ${f(x1 - w * 0.23)} ${f(bot)}H${f(x0 + w * 0.23)}C${f(x0 + w * 0.1)} ${f(bot)} ${f(x0)} ${y(0.93)} ${f(x0)} ${y(0.83)}Z`
  return [
    ...solid(B, c, { cls, rim: 0.2 }),
    S(`M${f(x0 + w * 0.3)} ${y(0.48)}C${f(x0 + w * 0.4)} ${y(0.3)} ${f(x0 + w * 0.58)} ${y(0.2)} ${f(x0 + w * 0.8)} ${y(0.16)}`, SN, 0.8, 0.55, 'wm-shine'),
    F(INT(ell(m, y0 - 0.1, hr * 0.85, 1.15), B), SH, 0.28, cls),
    ...solid(ell(hx, hy, hr), c, { dy: 0.6, cls, rim: 0.2 }),
    F(ell(hx - hr * 0.37, hy - hr * 0.42, hr * 0.22), SN, 0.7, 'wm-shine'),
  ]
}
// the person standing left of a badge
const WHO = (c, round) => person(9.3, 7.4, 4.1, 2.9, 15.7, 13.2, c, { round })
// a round clock seen from the front: raised rim, recessed cream face, four hour dots, dark hands on a pin
const dial = (cx, cy, R, rim, face, hand, hands, { cls = 'wm-k', hcls = 'wm-a', inr = 0.76, hw = 1.25, pin = rim } = {}) => {
  const r = R * inr
  return [
    ...solid(ell(cx, cy, R), rim, { cls }),
    F(ell(cx + 0.15, cy + 0.3, r + 0.15), SH, 0.2, cls),
    F(ell(cx, cy, r), face, 1, cls), F(ell(cx, cy, r), url(1), 1, cls),
    F([0, 90, 180, 270].map(a => { const t = a * Math.PI / 180; return ell(cx + r * 0.79 * Math.sin(t), cy - r * 0.79 * Math.cos(t), R * 0.065) }).join(''), hand, 0.42, cls),
    ...hands.map(([x, y]) => S(`M${f(cx)} ${f(cy + 0.35)}L${f(cx + x)} ${f(cy + y + 0.35)}`, SH, hw, 0.16, hcls)),
    ...hands.map(([x, y]) => S(`M${f(cx)} ${f(cy)}L${f(cx + x)} ${f(cy + y)}`, hand, hw, 1, hcls)),
    F(ell(cx, cy, hw * 0.7), pin, 1, hcls),
    S(arc(cx, cy, R * (1 + inr) / 2, 198, 258), SN, R * 0.1, 0.7, 'wm-shine'),
  ]
}
export default function render() {
  return done([GRADS(), ...ground(11.5, 21.9, 9, 1.1), ...WHO(v('c1', '#3D7EE0')),
    F(ell(17.5, 16.7, 4.9), SN, 0.94),
    ...dial(17.5, 16.5, 4.3, v('accent', '#F5A524'), v('c4', '#FFF8EE'), v('ink', '#3A3F50'), [[0, -2.1], [1.6, 0.7]], { hcls: 'wm-s', hw: 0.95, pin: v('ink', '#3A3F50') })])
}
