// forge/hand/soft3d/avocado.mjs — a halved avocado: thin dark green skin, a green edge fading to creamy flesh, and a big glossy brown stone in its
// hollow. Replaces the green pear with a grey hole. Roles: flesh c1, stone c2, skin c3, creamy flesh c4. Motion: stone wm-a at (12, 15).
const N = 'avocado'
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
const C1 = v('c1', '#A9CF55'), C2 = v('c2', '#8A5229'), C3 = v('c3', '#35571F'), C4 = v('c4', '#F1F2BE')
// the pear outline, shrunk toward (12, 13) by k
const half = k => turn('M0 -11.2C2.6 -11.2 3.9 -9.2 4.4 -6.4C5 -3.4 7.6 -1.6 7.6 2.6C7.6 6.6 4.4 8.8 0 8.8C-4.4 8.8 -7.6 6.6 -7.6 2.6C-7.6 -1.6 -5 -3.4 -4.4 -6.4C-3.9 -9.2 -2.6 -11.2 0 -11.2Z', 12, 13 - (1 - k) * 1.2, 0, k)
export default function render() {
  return [['defs', {}, [...GR(1, 2), ['radialGradient', { id: id(3), cx: 0.5, cy: 0.62, r: 0.62 }, [stop(0, C4), stop(0.62, C4), stop(1, C1)]]]], ...ground(12.4, 21.9, 7.6, 1.1),
    ...solid(half(1), C3, 'wm-k', 1, 0.45, 0.45, 0.35),
    P(half(0.91), { fill: C1 }), P(half(0.86), { fill: u(3) }), P(half(0.91), { fill: u(1), 'fill-opacity': 0.6 }),
    // hollow and stone
    P(ell(12, 15.1, 4.1), { fill: SH, 'fill-opacity': 0.16 }), P(ell(12.3, 15.6, 3.6), { fill: SH, 'fill-opacity': 0.22 }),
    P(ell(12, 15, 3.6), { fill: C2 }, 'wm-a'), P(ell(12, 15, 3.6), { fill: u(2) }, 'wm-a'),
    S('M9.9 14.7A2.3 2.3 0 0 1 11.4 12.9', SN, 0.75, 0.8, 'wm-shine'),
    S('M6.4 15.2C6.5 12.4 8.3 11 9.1 8.6C9.5 7.4 9.5 6 10.3 5', SN, 0.7, 0.85, 'wm-shine')]
}
