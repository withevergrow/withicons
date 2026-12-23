// forge/hand/soft3d/user-pen.mjs: a whole soft3d person with a yellow pencil, pink eraser and metal band, writing in front of the lower right corner.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { intersectSets, setOf } from '../../kernel/bool.mjs'
const N = 'user-pen'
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
const toSet = s => typeof s === 'string' ? setOf(parsePath(s, 0.08).map(p => p.pts)) : s
const INT = (a, b) => setD(intersectSets(toSet(a), toSet(b)), 0.012)
// a polygon with every corner rounded (radius r, or one per corner)
const rpoly = (pts, r) => 'M' + pts.map(([x, y], i) => {
  const n = pts.length, [px, py] = pts[(i + n - 1) % n], [nx, ny] = pts[(i + 1) % n], a = Math.hypot(px - x, py - y), b = Math.hypot(nx - x, ny - y), k = Array.isArray(r) ? r[i] : r
  return `${f(x + (px - x) * k / a)} ${f(y + (py - y) * k / a)}Q${f(x)} ${f(y)} ${f(x + (nx - x) * k / b)} ${f(y + (ny - y) * k / b)}`
}).join('L') + 'Z'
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
// the light edge that keeps a part readable on top of the person
const HALO = d => [F(d, SN, 0.94, 'wm-s'), S(d, SN, 1.1, 0.94, 'wm-s'), S(mv(d, 0, 0.6), SN, 1.1, 0.94, 'wm-s')]
export default function render() {
  // pencil frame: tip at (13.3, 21), t along the pencil up to the right, s across it
  const u = Math.SQRT1_2, w = 1.7, p = (t, s) => [13.3 + u * (t + s), 21 + u * (s - t)], q = (t, s) => p(t, s).map(f).join(' ')
  const seg = (a, b) => `M${q(a, -w)}L${q(b, -w)}L${q(b, w)}L${q(a, w)}Z`, INK = v('ink', '#2B2F3A')
  const ALL = rpoly([p(0, 0), p(2.7, -w), p(11.3, -w), p(11.3, w), p(2.7, w)], [0.3, 0.3, 1.2, 1.2, 0.3])
  const paint = (d, c) => [F(d, c, 1, 'wm-s')]
  return done([GRADS(), ...ground(11.5, 21.9, 9.4, 1.1), ...WHO(v('c1', '#3D7EE0')), ...HALO(ALL),
    F(mv(ALL, 0, 0.6), v('c2', '#F7B52C'), 1, 'wm-s'), F(mv(ALL, 0, 0.6), SH, 0.36, 'wm-s'),
    ...paint(ALL, v('c3', '#F28BA8')), ...paint(seg(2.7, 9.2), v('c2', '#F7B52C')), ...paint(seg(8.2, 9.5), v('c4', '#C3CAD6')),
    ...paint(`M${q(0, 0)}L${q(2.7, -w)}L${q(2.7, w)}Z`, v('tint', '#F6DDBB')), ...paint(`M${q(0, 0)}L${q(1.15, -0.72)}L${q(1.15, 0.72)}Z`, INK),
    F(`M${q(2.7, 0.55)}L${q(11, 0.55)}L${q(11, w - 0.05)}L${q(2.7, w)}Z`, SH, 0.16, 'wm-s'),
    S(ALL, SH, 0.4, 0.22, 'wm-s'), S(`M${q(3.4, -0.85)}L${q(7.6, -0.85)}`, SN, 0.6, 0.65, 'wm-shine'), S(`M${q(10, -0.9)}L${q(10.5, -0.9)}`, SN, 0.6, 0.65, 'wm-shine')])
}
