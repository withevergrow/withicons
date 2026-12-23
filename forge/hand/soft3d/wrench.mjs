// forge/hand/soft3d/wrench.mjs — a polished steel combination spanner on the diagonal: even open jaws, a straight shank with a pressed groove and
// a ring end. Replaces the faceted claw. Roles: steel c1, light c2, dark steel c3.
const N = 'wrench'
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
const C1 = v('c1', '#B7C3D0'), C2 = v('c2', '#F4F8FB'), C3 = v('c3', '#64748A')
export default function render() {
  const at = d => turn(d, 11.8, 11.5, 45, 1)
  // the ring's hole runs the other way round, so it stays open
  const BODY = at('M-1.9 -12L-1.9 -8.2Q-1.9 -6.4 0 -6.4Q1.9 -6.4 1.9 -8.2L1.9 -12C4.3 -11.2 5.4 -9.3 5.3 -7.2C5.2 -5 3.8 -3.4 1.75 -2.6L1.75 6.2C2.9 6.9 3.5 8 3.5 9.3C3.5 11.2 1.9 12.7 0 12.7C-1.9 12.7 -3.5 11.2 -3.5 9.3C-3.5 8 -2.9 6.9 -1.75 6.2L-1.75 -2.6C-3.8 -3.4 -5.2 -5 -5.3 -7.2C-5.4 -9.3 -4.3 -11.2 -1.9 -12ZM0 7.7C-0.9 7.7 -1.6 8.4 -1.6 9.3C-1.6 10.2 -0.9 10.9 0 10.9C0.9 10.9 1.6 10.2 1.6 9.3C1.6 8.4 0.9 7.7 0 7.7Z')
  return [['defs', {}, [['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, C2, 0.95), stop(0.45, C2, 0.1), stop(1, C3, 0.45)]]]], ...ground(12, 21.6, 8.2, 1.1),
    P(wall(BODY, 0.5, 0.65), { fill: C3, stroke: C3, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }), P(BODY, { fill: C1, stroke: C1, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }), P(BODY, { fill: u(3), stroke: u(3), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }),
    S(at('M0 -1.4L0 4.6'), C3, 1.15, 0.6), S(at('M0.35 -1.2L0.35 4.6'), C2, 0.35, 0.8, 'wm-shine'),
    S(at('M-4.3 -7C-4.4 -8.4 -3.9 -9.5 -3 -10.3'), SN, 0.7, 0.95, 'wm-shine'), S(at('M-1.3 -1.6L-1.3 5'), SN, 0.4, 0.9, 'wm-shine'), S(at('M-2.7 9.6C-2.7 8.4 -2.1 7.5 -1.2 7'), SN, 0.5, 0.9, 'wm-shine')]
}
