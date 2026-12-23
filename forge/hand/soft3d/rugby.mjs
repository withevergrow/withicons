// forge/hand/soft3d/rugby.mjs — a leather rugby ball on the diagonal with a white band near each end, a long seam and a short white lace, all
// wrapped around the ball. Replaces the teal lemon with orange bars. Roles: leather c1, bands and lace c2, dark c4. Motion: lace wm-a.
const N = 'rugby'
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
const C1 = v('c1', '#A35427'), C2 = v('c2', '#F7F2E8'), C4 = v('c4', '#5C2C12')
const AT = d => turn(d, 12, 11.6, -45)
// half width of the ball at u along its axis (blunt points), and a hoop around it that bulges toward the nose
const A = 10.6, B = 6.3, w = u => B * Math.pow(Math.max(0, 1 - (u / A) ** 2), 0.62)
const hoop = (u, back) => { const p = Array.from({ length: 9 }, (_, i) => { const a = (-90 + i * 22.5) * Math.PI / 180; const x = u + 1.1 * Math.cos(a) * w(u) / B; return `${f(x)} ${f(w(u) * Math.sin(a))}` }); return (back ? p.reverse() : p).join('L') }
const band = (u0, u1) => `M${hoop(u0)}L${Array.from({ length: 5 }, (_, i) => { const u = u0 + (u1 - u0) * (i + 1) / 6; return `${f(u)} ${f(w(u))}` }).join('L')}L${hoop(u1, 1)}L${Array.from({ length: 5 }, (_, i) => { const u = u1 + (u0 - u1) * (i + 1) / 6; return `${f(u)} ${f(-w(u))}` }).join('L')}Z`
export default function render() {
  const us = Array.from({ length: 33 }, (_, i) => -A * Math.cos(i * Math.PI / 32))
  const BALL = AT(`M${us.map(u => `${f(u)} ${f(-w(u))}`).join('L')}L${us.slice(1, -1).reverse().map(u => `${f(u)} ${f(w(u))}`).join('L')}Z`)
  const BANDS = AT(band(-7.6, -5.7)) + AT(band(5.7, 7.6))
  const LACE = 'M-2.9 -1.9C-1 -2.3 1.6 -2.3 3.5 -1.9'
  const ticks = [-2.1, -0.7, 0.7, 2.1].map(x => `M${f(x + 0.2)} -3.1L${f(x + 0.4)} -1.1`).join('')
  return [['defs', {}, GR(2)], ...ground(12.3, 21.4, 7.6, 1.2),
    P(wall(BALL, 0.4, 0.5), { fill: C4 }), P(BALL, { fill: C1, stroke: C1, 'stroke-width': 0.4, 'stroke-linejoin': 'round' }),
    S(AT('M-10.2 0C-6 -1.9 -2 -2.3 0.6 -2.2C4 -2.2 7 -1.6 10.3 0'), C4, 0.5, 0.75),
    P(BANDS, { fill: C2 }), P(BALL, { fill: u(2) }),
    S(mv(AT(LACE + ticks), 0.2, 0.3), SH, 0.75, 0.35, 'wm-a'), S(AT(LACE), C2, 0.7, null, 'wm-a'), S(AT(ticks), C2, 0.85, null, 'wm-a'),
    S(AT('M-4.4 -4.4C-2.4 -5.2 0 -5.5 2.4 -5.3'), SN, 0.85, 0.75, 'wm-shine')]
}
