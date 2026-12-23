// forge/hand/soft3d/contact-round.mjs: a stack of contact cards: two card edges behind, a white front card with a violet person and a name line.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { intersectSets, setOf } from '../../kernel/bool.mjs'
const N = 'contact-round'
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
// rounded rect, r a number or per corner [tl, tr, br, bl]
const rr = (x, y, w, h, r) => {
  const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r], arc = (k, X, Y) => (k ? `A${f(k)} ${f(k)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${arc(b, x + w, y + b)}V${f(y + h - c)}${arc(c, x + w - c, y + h)}H${f(x + d)}${arc(d, x, y + h - d)}V${f(y + a)}${arc(a, x + a, y)}Z`
}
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
export default function render() {
  const CARD = rr(3, 6.6, 18, 13.8, 2.6), PAGE = v('c4', '#F6F8FC'), C = v('c2', '#3D7EE0')
  return done([GRADS(), ...ground(12, 21.9, 9.6, 1.1),
    ...solid(rr(6.6, 2.2, 10.8, 6, 1.6), v('c3', '#93C5FD'), { dy: 0, rim: 0.2 }), F(rr(6.6, 2.2, 10.8, 6, 1.6), SH, 0.12),
    ...solid(rr(4.8, 4.2, 14.4, 6, 2), v('c3', '#93C5FD'), { dy: 0, rim: 0.2 }),
    ...solid(CARD, C, { dy: 0.8 }), S('M4 11V9.4C4 8.2 4.7 7.6 5.9 7.6H11', SN, 0.6, 0.6, 'wm-shine'),
    ...person(12, 11, 2.5, 7.6, 16.4, 14.2, PAGE, { bot: 18.4, cls: 'wm-a', round: true })])
}
