// forge/hand/soft3d/utensils.mjs — a polished steel fork and table knife side by side, standing on the same line, one even bevel and highlight
// each. Replaces the fork with a clipped, warped knife. Roles: steel c1, dark steel c2, light c3. Motion: fork wm-k, knife wm-a.
const N = 'utensils'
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
const C1 = v('c1', '#C3CDD8'), C2 = v('c2', '#6F7F92'), C3 = v('c3', '#F2F6FA')
const FORK = 'M-3 0.5Q-3 0 -2.45 0Q-1.9 0 -1.9 0.5L-1.8 5.1Q-1.75 5.7 -1.25 5.7Q-0.75 5.7 -0.7 5.1L-0.6 0.5Q-0.6 0 0 0Q0.6 0 0.6 0.5L0.7 5.1Q0.75 5.7 1.25 5.7Q1.75 5.7 1.8 5.1L1.9 0.5Q1.9 0 2.45 0Q3 0 3 0.5L3 6.2C3 8.4 2 9.6 0.95 10.2L1.35 17.8Q1.35 19.2 0 19.2Q-1.35 19.2 -1.35 17.8L-0.95 10.2C-2 9.6 -3 8.4 -3 6.2Z'
const KNIFE = 'M-1.7 0.7Q-1.7 -0.1 -0.9 0C1.5 0.5 2.5 4.4 2.5 8.2Q2.5 10.9 1 11.2L1.35 17.8Q1.35 19.2 0 19.2Q-1.35 19.2 -1.35 17.8L-1.2 11.2L-1.7 11.2Z'
const steel = (d, cls) => [P(wall(d, 0.4, 0.45), { fill: C2 }, cls), P(d, { fill: C1 }, cls), P(d, { fill: u(3) }, cls)]
export default function render() {
  const F = d => turn(d, 7.4, 2), K = d => turn(d, 16.8, 2)
  return [['defs', {}, [['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 0.35 }, [stop(0, C3, 0.95), stop(0.4, C3, 0.15), stop(0.6, C2, 0.05), stop(1, C2, 0.5)]]]],
    ...ground(12.3, 21.6, 8.6, 1),
    ...steel(F(FORK), 'wm-k'), S(F('M-2.45 1L-2.45 6.2C-2.4 7.8 -1.8 8.7 -1 9.3'), SN, 0.45, 0.95, 'wm-shine'), S(F('M-0.5 11.4L-0.7 17.6'), SN, 0.5, 0.95, 'wm-shine'),
    ...steel(K(KNIFE), 'wm-a'), S(K('M1.7 5C2 7 2 8.8 1.4 10'), C2, 0.4, 0.55, 'wm-a'), S(K('M-1.1 1.2L-1.1 10.2'), SN, 0.5, 0.95, 'wm-shine'), S(K('M-1.1 11.4L0.9 11.4'), C2, 0.45, 0.6, 'wm-a'), S(K('M-0.6 12.6L-0.7 17.6'), SN, 0.5, 0.95, 'wm-shine')]
}
