// forge/hand/soft3d/ice-cream.mjs — a round strawberry scoop with a melting frill on a golden waffle cone, front view. Replaces the pink
// cylinder with two sticks. Roles: scoop c1, cone c2, light c3, cone light c4. Motion: the cone wm-a, the scoop wm-k.
const N = 'ice-cream'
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
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#FF8FB1'), C2 = v('c2', '#E0A050'), C3 = v('c3', '#E85D8A'), C4 = v('c4', '#F7D08E')
export default function render() {
  const CONE = 'M6.4 11.6H17.6L12.9 21.3Q12 22.8 11.1 21.3Z'
  const SCOOP = 'M12 1.8C16 1.8 18.7 4.7 18.7 8.3C18.7 9 18.6 9.6 18.5 10.1C19.4 10.4 19.8 11.1 19.6 11.9C19.3 13 17.9 13.1 17.2 12.4C16.8 13.8 14.9 13.9 14.4 12.6C14.2 14.9 11.4 15 11.1 12.7C10.4 13.8 8.7 13.7 8.2 12.4C7.3 13.2 5 13.2 4.5 11.9C4.2 11.1 4.6 10.4 5.5 10.1C5.4 9.6 5.3 9 5.3 8.3C5.3 4.7 8 1.8 12 1.8Z'
  const L = (a, b, c, d) => `M${q(a, b)}L${q(c, d)}`
  // waffle grid, each line kept inside the cone
  const GRID = [L(9.6, 12, 14.7, 17.1), L(13.2, 12, 16.1, 14.8), L(7.4, 13, 13.4, 19.6), L(14.6, 12, 9.4, 17.2), L(11, 12, 8, 14.8), L(16.8, 13, 10.6, 19.6)].join('')
  return [['defs', {}, GR(1, 2)], ...ground(12.2, 22.3, 4.8, 0.9),
    ...solid(CONE, C2, 'wm-a', 1, 0.45, 0.2, 0.3), S(mv(GRID, 0.12, 0.25), C4, 0.5, 0.9, 'wm-a'), S(GRID, SH, 0.45, 0.32, 'wm-a'),
    P('M7 12.6H17.1L15.9 15C13 16.4 10.6 16.2 8.2 15Z', { fill: SH, 'fill-opacity': 0.2 }, 'wm-a'),
    ...solid(SCOOP, C1, 'wm-k', 2, 0.35, 0.5, 0.24),
    S('M6.6 11.1C8.4 11.8 10.2 11.9 12 11.8C14 11.8 15.8 11.6 17.4 10.9', C3, 0.6, 0.55),
    S('M9.2 9.1L10 9.5M12.6 5.4L13.4 5.1M15.2 8.5L15.9 8M11.9 8.2L12.2 7.5M14.4 10L15.2 10.1', C3, 0.6, 0.75),
    S('M7.3 8.2C7.4 6 8.6 4.5 10.4 3.8', SN, 1.05, 0.85, 'wm-shine'), S('M5.8 11.3L6.2 11.3', SN, 0.6, 0.7, 'wm-shine')]
}
