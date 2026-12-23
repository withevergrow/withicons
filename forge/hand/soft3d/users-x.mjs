// forge/hand/soft3d/users-x.mjs: the family pair in two blues with a red cross badge standing in front of the lower right corner.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { intersectSets, setOf } from '../../kernel/bool.mjs'
const N = 'users-x'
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
// the family badge: a small raised disc with a light halo standing on top of the whole object, and a white glyph
const badge = (cx, cy, r, c, glyph, w = 1.5, cls = 'wm-s') => [
  F(ell(cx + 0.4, cy + 0.9, r + 0.5), SH, 0.18, cls), F(ell(cx, cy, r + 0.55), SN, 0.94, cls),
  ...solid(ell(cx, cy, r), c, { dy: 0.55, cls, rim: 0 }),
  S(arc(cx, cy, r - 0.65, 195, 255), SN, 0.5, 0.6, 'wm-shine'),
  S(mv(glyph, cx, cy + 0.35), SH, w, 0.25, cls), S(mv(glyph, cx, cy), SN, w, 1, cls),
]
const CROSS = 'M-1.35 -1.35L1.35 1.35M1.35 -1.35L-1.35 1.35'
// the family pair: a whole second person standing behind to the right, overlapped by the whole person in front
const DUO = (front, back, { round = false, acls = 'wm-a', x1 = 21.9, bot = 20.2 } = {}) => [
  ...person((10.3 + x1) / 2, 6, 3.2, 10.3, x1, 10.6, back, { bot, round, cls: acls }),
  F(INT(ell(9.7, 20.4, 6.9, 7.6), `M11 11.6H${f(x1 - 0.6)}V${f(bot - 0.4)}H11Z`), SH, 0.16, acls),
  ...person(8.8, 8, 3.8, 2.4, 15.2, 13.4, front, { round }),
]
export default function render() { return done([GRADS(), ...ground(12, 21.9, 9.8, 1.1), ...DUO(v('c1', '#3D7EE0'), v('c3', '#93C5FD'), { acls: 'wm-k', x1: 20.7, bot: 19.2 }), ...badge(17.7, 16.6, 4, v('accent', '#E5483F'), CROSS, 1.6)]) }
