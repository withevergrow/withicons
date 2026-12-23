// forge/hand/soft3d/surfboard.mjs — a surfboard seen from above on the diagonal: a clean white foam deck with a pointed nose, a rounded tail, a wooden
// stringer and two blue stripes across it, a thick shaded rail. Replaces the red slab. Roles: deck c1, stripes c2, stringer c3, rail c4.
// Motion: the stripes wm-a.
const N = 'surfboard'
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
const C1 = v('c1', '#FBF7EC'), C2 = v('c2', '#1E9BC4'), C3 = v('c3', '#C08A52'), C4 = v('c4', '#F2744E')
const AT = d => turn(d, 12, 11.4, -45)
export default function render() {
  const BOARD = AT('M12.4 0C9.6 -2.2 5.4 -4 -0.6 -4C-5.6 -4 -9 -3.3 -10.6 -2.2C-11.7 -1.4 -11.7 1.4 -10.6 2.2C-9 3.3 -5.6 4 -0.6 4C5.4 4 9.6 2.2 12.4 0Z')
  const NOSE = AT('M12.4 0C11 -1.1 9.4 -2 7.2 -2.75L7.2 2.75C9.4 2 11 1.1 12.4 0Z')
  return [['defs', {}, GR(1)], ...ground(11.6, 21.4, 8.8, 1.2),
    P(wall(BOARD, 0.5, 0.75, 9), { fill: C2 }), P(wall(BOARD, 0.5, 0.75, 9), { fill: SH, 'fill-opacity': 0.35 }), P(BOARD, { fill: C1 }),
    P(NOSE, { fill: C2 }, 'wm-a'), P(AT('M5.9 -3.12L4.7 -3.42L4.7 3.42L5.9 3.12Z'), { fill: C4 }, 'wm-a'), P(AT('M-7.2 -3.6L-5.4 -3.86L-5.4 3.86L-7.2 3.6Z'), { fill: C2 }, 'wm-a'),
    S(AT('M-10.6 0L10.6 0'), C3, 0.55), P(BOARD, { fill: u(1) }),
    S(AT('M-8.8 -2.2C-6 -2.9 -2 -3.1 2.4 -2.8'), SN, 0.7, 0.95, 'wm-shine')]
}
