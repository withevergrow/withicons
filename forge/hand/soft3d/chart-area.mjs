// forge/hand/soft3d/chart-area.mjs: a rounded tube L axis holding two stacked soft area hills (teal behind, purple in front) with lit ridges.
const N = 'chart-area'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// a polygon with every corner rounded (radius r, quadratic corners)
const rpoly = (pts, r) => {
  const n = pts.length, o = []
  for (let i = 0; i < n; i++) {
    const [x, y] = pts[i], [px, py] = pts[(i + n - 1) % n], [nx, ny] = pts[(i + 1) % n]
    const a = Math.hypot(px - x, py - y), b = Math.hypot(nx - x, ny - y), k = Array.isArray(r) ? r[i] : r
    o.push([f(x + (px - x) * k / a), f(y + (py - y) * k / a), f(x), f(y), f(x + (nx - x) * k / b), f(y + (ny - y) * k / b)])
  }
  return 'M' + o.map(([ax, ay, cx, cy, bx, by]) => `${ax} ${ay}Q${cx} ${cy} ${bx} ${by}`).join('L') + 'Z'
}
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.6, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.25) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(ry * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.36, cy: 0.3, r: 0.8 }, [stop(0, SN, 0.7), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.38)]],
]
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.14, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k') => [S(mv(d, 0.3, 0.55), c, w, 1, cls), S(mv(d, 0.3, 0.55), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(1), w, 1, cls)]
const AX = v('c4', '#8A97AB'), FRONT = v('c1', '#8A66DE'), BACK = v('c3', '#36B5A6')
const BK = 'M6.4 17.3V11.4C7.7 8.6 9.6 7.9 11.2 9.6C12.5 11 13.7 7.4 15.6 5.6C17 4.3 18.4 4.5 19.6 4.4V17.3A1 1 0 0 1 18.6 18.3H7.4A1 1 0 0 1 6.4 17.3Z'
const FR = 'M6.4 17.3V15C8 12.7 9.5 12.5 11.1 13.9C12.6 15.2 14.3 11.4 16.4 10.4C17.8 9.7 18.8 10.3 19.6 10V17.3A1 1 0 0 1 18.6 18.3H7.4A1 1 0 0 1 6.4 17.3Z'
export default function render() {
  return [['defs', {}, GR()], ...ground(12.4, 22, 9.6, 0.8),
    ...tube('M3.6 3.6V17.9A2.5 2.5 0 0 0 6.1 20.4H20.4', AX, 2.2),
    S('M3.2 4.6V15', SN, 0.5, 0.6, 'wm-shine'),
    ...solid(BK, BACK, 'wm-a', 0, 0.14, 0.35, 0.5),
    S('M6.9 11.2C8 9.1 9.6 8.6 10.9 10', SN, 0.55, 0.7, 'wm-shine'),
    ...solid(FR, FRONT, 'wm-a', 0, 0.14, 0.35, 0.5),
    S('M6.9 14.7C8.2 13.1 9.6 13 10.8 14', SN, 0.55, 0.75, 'wm-shine'), S('M14.6 12C15.3 11.2 15.9 10.9 16.5 10.7', SN, 0.55, 0.6, 'wm-shine')]
}
