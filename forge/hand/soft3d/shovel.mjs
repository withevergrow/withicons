// forge/hand/soft3d/shovel.mjs — a digging spade on the diagonal: a pointed steel blade with a lit left half, a steel socket, a wooden shaft and
// a D grip. Replaces the faceted scoop with a T bar. Roles: steel c1, wood c2, dark wood c4.
const N = 'shovel'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// place a local M/L/C/Q path: scale k, turn by deg, move to (x, y)
const turn = (d, x, y, deg = 0, k = 1) => { const a = deg * Math.PI / 180, c = Math.cos(a) * k, s = Math.sin(a) * k
  return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, p, r) => q(x + p * c - r * s, y + p * s + r * c)) }
// a round bar along a centre line: shaded underside, body, lit ridge
const tube = (d, c, w, cls = 'wm-k', ridge = 0.6) => [S(mv(d, 0.3, 0.45), c, w, null, cls), S(mv(d, 0.3, 0.45), SH, w, 0.36, cls), S(d, c, w, null, cls), S(mv(d, -w * 0.14, -w * 0.18), SN, w * 0.26, ridge, 'wm-shine')]
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#AAB8C6'), C2 = v('c2', '#B5703A'), C4 = v('c4', '#6B3F20')
export default function render() {
  const at = d => turn(d, 11.8, 11.6, 45, 0.95)
  const BLADE = at('M-3.9 2.2Q-3.9 0.8 -2.5 0.8L2.5 0.8Q3.9 0.8 3.9 2.2L3.9 6.8C3.9 9.6 2.2 11.6 0.5 12.7Q0 13 -0.5 12.7C-2.2 11.6 -3.9 9.6 -3.9 6.8Z')
  const GRIP = at('M0 -8.6C-0.4 -9.8 -2.3 -10 -2.3 -11.8L2.3 -11.8C2.3 -10 0.4 -9.8 0 -8.6Z')
  return [['defs', {}, GR(1)], ...ground(11, 21.6, 7.6, 1.1),
    ...tube(GRIP, C2, 1.5), ...tube(at('M0 -8.8L0 1'), C2, 1.9), S(at('M-2.3 -11.8L2.3 -11.8'), C4, 1.7), S(at('M-2 -12.1L1.6 -12.1'), SN, 0.4, 0.5, 'wm-shine'),
    ...solid(BLADE, C1, 'wm-k', 1, 0.45, 0.55, 0.4),
    P(at('M0 0.8L2.5 0.8Q3.9 0.8 3.9 2.2L3.9 6.8C3.9 9.6 2.2 11.6 0.5 12.7Q0.2 12.9 0 12.9Z'), { fill: SH, 'fill-opacity': 0.13 }),
    ...solid(at('M-1.5 -2.6Q-1.5 -3.1 -1 -3.1L1 -3.1Q1.5 -3.1 1.5 -2.6L1.5 2.4C1.5 4 0.8 5.2 0 6C-0.8 5.2 -1.5 4 -1.5 2.4Z'), C1, 'wm-k', 1, 0.25, 0.3, 0.35),
    S(at('M-0.7 -2L-0.7 2.2'), SN, 0.5, 0.85, 'wm-shine'), S(at('M-2.8 2.2L-2.8 6.8C-2.7 8.3 -2.2 9.5 -1.4 10.5'), SN, 0.7, 0.9, 'wm-shine')]
}
