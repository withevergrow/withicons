// forge/hand/soft3d/feather.mjs — one quill feather lying on the diagonal: a pale vane with two soft splits, a shaded lower half, fine barbs
// and a tan shaft ending in a writing point. Replaces the orange lemon with a teal bar. Roles: vane c1, shaft c2, tip c3.
const N = 'feather'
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
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#F1E6D0'), C2 = v('c2', '#B98B52'), C3 = v('c3', '#8A6238')
// local: the quill points down the y axis, vane from y -10.5 to 5
const VANE = 'M0.6 -11.4C3.4 -9.4 4.4 -6 4.1 -2.6L2.9 -2.2L4 -1.4C3.8 1 3 3.4 0.4 5.4L-0.4 5.4C-2.6 4.2 -3.7 2.6 -3.9 0.6L-2.6 0.2L-4.1 -0.8C-4.6 -5 -2.8 -9.2 0.6 -11.4Z'
const HALF = 'M0.6 -11.4C3.4 -9.4 4.4 -6 4.1 -2.6L2.9 -2.2L4 -1.4C3.8 1 3 3.4 0.4 5.4L0 5.4C-0.3 0 -0.2 -5 0.6 -11.4Z'
const at = d => turn(d, 13, 10.6, 42)
export default function render() {
  const barbs = [-7.4, -5, -2.6, -0.2, 2.2].map(y => `M-0.1 ${y + 1.4}L${y > 1 || y < -7 ? 1.9 : 2.7} ${f(y - 0.6)}M-0.2 ${y + 1.4}L${y > 1 || y < -7 ? -1.8 : -2.7} ${f(y - 0.6)}`).join('')
  return [['defs', {}, GR(0, 1)], ...ground(11.4, 21.4, 8.4, 1.1),
    S(at('M0 4.6L0 13.6'), C3, 1.15), S(at('M-0.2 5.2L-0.2 12.6'), SN, 0.35, 0.45, 'wm-shine'),
    ...solid(at(VANE), C1, 'wm-k', 1, 0.45, 0.6, 0.32),
    P(at(HALF), { fill: C2, 'fill-opacity': 0.42 }),
    S(at(barbs), C3, 0.4, 0.42),
    S(at('M0.5 -9.8C-0.2 -5 -0.2 0 0 6.4'), C3, 0.8),
    S(at('M-3.2 -2.4C-3.2 -5.2 -2.2 -7.8 -0.7 -9.4'), SN, 0.7, 0.85, 'wm-shine')]
}
