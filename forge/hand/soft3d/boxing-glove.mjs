// forge/hand/soft3d/boxing-glove.mjs: a glossy red boxing glove standing upright: big padded fist, a separate thumb wrapped in front, a cuff with a white lace band.
const N = 'boxing-glove'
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
const RED = v('c1', '#E5483F'), BAND = v('c2', '#FFF6EC'), DEEP = v('c3', '#B8302B')
export default function render() {
  const fist = 'M8.2 17.4C5.6 17.4 4.4 14.6 4.4 11.4C4.4 5.8 7.9 2.4 12.6 2.4C17.4 2.4 19.8 5.6 19.8 10C19.8 13.8 18.6 17.4 15.8 17.4Z'
  const thumb = 'M4.4 14.6C3.6 12.6 3.9 9.8 5.6 8.8C7.1 7.9 9 8.6 9.6 10.4C10.2 12.2 10 14.6 9 15.9C7.9 17.2 5.2 16.6 4.4 14.6Z'
  return [['defs', {}, GR()], ...ground(12, 22.2, 7.4, 0.85),
    ...solid(rr(7, 15.8, 10.2, 5.6, 1.8), RED, 'wm-k', 0),
    P(rr(7, 17.3, 10.2, 1.8, 0), { fill: BAND }), P(rr(7, 17.3, 10.2, 1.8, 0), { fill: u(1) }),
    S('M9.6 17.6L10.6 18.8M12.1 17.6L13.1 18.8M14.6 17.6L15.6 18.8', DEEP, 0.45, 0.55),
    ...solid(fist, RED, 'wm-a', 0),
    S('M9 6.6C11.4 5.6 14.6 5.7 17.2 7', DEEP, 0.55, 0.35, 'wm-a'),
    P(mv(thumb, 0.5, 0.3), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'),
    ...solid(thumb, RED, 'wm-a', 0, 0.22, 0.3, 0.45),
    S('M6.6 7.6C7.6 5.4 9.4 4.2 11.6 3.9', SN, 0.9, 0.8, 'wm-shine'),
    S('M5.2 12.4C5.1 11 5.6 10 6.6 9.6', SN, 0.55, 0.65, 'wm-shine')]
}
