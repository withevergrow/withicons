// forge/hand/soft3d/carrot.mjs — a plump orange carrot on the diagonal with growth creases and a tuft of feathery green leaves. Replaces the
// blue-topped cone. Roles: root c1, leaves c2, creases c3, light c4. Motion: leaves wm-a, swinging at (16.5, 7.5).
const N = 'carrot'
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
const C1 = v('c1', '#F58A24'), C2 = v('c2', '#4FA341'), C3 = v('c3', '#C4560F'), C4 = v('c4', '#FFE0B8')
export default function render() {
  const at = d => turn(d, 15.6, 8.6, 45, 1.1)
  const ROOT = at('M0 -0.8C1.6 -1.7 4.6 -1.1 4.7 1.7C4.8 5 2.6 10.6 0.8 14.6Q0 16.2 -0.8 14.6C-2.6 10.6 -4.8 5 -4.7 1.7C-4.6 -1.1 -1.6 -1.7 0 -0.8Z')
  // a frond with three pairs of rounded lobes
  const FROND = 'M0 0.6C-0.5 -0.4 -0.6 -0.9 -0.6 -1.5C-1.9 -1.6 -2.2 -2.9 -1.4 -3.5C-2.3 -4.2 -1.9 -5.5 -1 -5.7C-1.2 -6.9 -0.7 -7.6 0 -7.8C0.7 -7.6 1.2 -6.9 1 -5.7C1.9 -5.5 2.3 -4.2 1.4 -3.5C2.2 -2.9 1.9 -1.6 0.6 -1.5C0.6 -0.9 0.5 -0.4 0 0.6Z'
  const frond = (deg, k) => [...solid(turn(FROND, 16, 8, deg, k), C2, 'wm-a', 1, 0.25, 0.35, 0.32), S(turn('M0 -0.6L0 -6.2', 16, 8, deg, k), SN, 0.4, 0.45, 'wm-shine')]
  return [['defs', {}, [['radialGradient', { id: id(0), cx: 0.42, cy: 0.24, r: 0.9 }, [stop(0, SN, 0.45), stop(0.34, SN, 0.04), stop(0.5, C3, 0), stop(1, C3, 0.8)]], ...GR(1)]], ...ground(12, 21.4, 8.6, 1.1),
    ...frond(2, 0.84), ...frond(88, 0.84), ...frond(45, 0.92),
    P(wall(ROOT, 0.4, 0.5), { fill: C3 }), P(ROOT, { fill: C1 }), P(ROOT, { fill: u(0) }),
    P(at('M-1.8 -0.1C-0.8 -0.9 0.8 -0.9 1.8 -0.1C0.8 0.5 -0.8 0.5 -1.8 -0.1Z'), { fill: C3, 'fill-opacity': 0.5 }),
    S(at('M4.4 3.2C3.6 3.6 2.8 3.7 2 3.6M-4.1 5.2C-3.2 5.7 -2.2 5.8 -1.2 5.6M3.2 7C2.6 7.3 2 7.4 1.4 7.3M-2.4 9.2C-1.8 9.5 -1.2 9.6 -0.5 9.4'), C3, 0.55, 0.8),
    S(at('M-3.3 1.8C-3.3 1 -2.8 0.5 -2 0.4'), C4, 0.8, 0.9, 'wm-shine'), S(at('M-3 3.4L-2.9 4.1'), C4, 0.8, 0.8, 'wm-shine')]
}
