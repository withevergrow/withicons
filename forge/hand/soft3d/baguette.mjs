// forge/hand/soft3d/baguette.mjs — a long golden baguette lying on the diagonal with tapered ends, open pale scores and a floury shine.
// Replaces the yellow tube with pills. Roles: crust c1, scored crumb c2, dark crust c3.
const N = 'baguette'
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
const C1 = v('c1', '#DC9A4C'), C2 = v('c2', '#FBE6BE'), C3 = v('c3', '#9C5A24')
const at = d => turn(d, 12, 11.4, -42)
export default function render() {
  const LOAF = 'M-11.6 0.2C-11.2 -2.2 -7.6 -3.5 0 -3.5C7.6 -3.5 11.2 -2.2 11.6 0.2C11.2 2.4 7.6 3.5 0 3.5C-7.6 3.5 -11.2 2.4 -11.6 0.2Z'
  // a score: a slanted eye opened along the top of the loaf
  const score = x => `M${f(x - 1.7)} 1.6C${f(x - 1.5)} -0.4 ${f(x - 0.1)} -2 ${f(x + 1.9)} -2.5C${f(x + 1.7)} -0.5 ${f(x + 0.3)} 1.1 ${f(x - 1.7)} 1.6Z`
  const S4 = [-6.9, -2.3, 2.3, 6.9]
  return [['defs', {}, [['linearGradient', { id: id(0), x1: 6, y1: 5, x2: 15.4, y2: 16.5, gradientUnits: 'userSpaceOnUse' }, [stop(0.2, SN, 0.45), stop(0.48, SN, 0), stop(0.6, C3, 0), stop(0.95, C3, 0.75)]]]],
    ...ground(12.4, 21.2, 9, 1.2),
    P(wall(at(LOAF), 0.45, 0.75), { fill: C3 }), P(at(LOAF), { fill: C1 }), P(at(LOAF), { fill: u(0) }),
    P(S4.map(x => at(score(x))).join(''), { fill: C3, 'fill-opacity': 0.85 }),
    P(S4.map(x => mv(at(score(x)), 0.25, 0.4)).join(''), { fill: C2 }),
    S(S4.map(x => at(`M${f(x - 0.8)} 0.7C${f(x - 0.4)} -0.3 ${f(x + 0.3)} -1.1 ${f(x + 1.2)} -1.6`)).join(''), C1, 0.4, 0.7),
    S(at('M-10.2 -0.4C-9.6 -1.4 -8.4 -2 -7 -2.4'), SN, 0.7, 0.75, 'wm-shine'), S(at('M-3.6 -2.9L-1.8 -3'), SN, 0.5, 0.65, 'wm-shine'), S(at('M1.2 -3L3 -2.9'), SN, 0.5, 0.65, 'wm-shine')]
}
