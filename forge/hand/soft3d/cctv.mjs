// forge/hand/soft3d/cctv.mjs: a chunky white security camera with a blue sun visor, a big dark lens with blue glass and a red record light, held by a short arm on a grey wall plate.
const N = 'cctv'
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
const BODY = v('c2', '#EEF1F5'), BLUE = v('c1', '#4C8DF0'), DARK = v('c3', '#2E3350'), MET = v('c4', '#97A3B6'), LED = v('accent', '#EE5A3C')
export default function render() {
  return [['defs', {}, GR()], ...ground(12.6, 21.2, 8.6, 0.8),
    ...solid(rr(19.2, 5.4, 3, 13.4, 1.5), MET, 'wm-k', 0, 0.16),
    P(ell(20.7, 7.2, 0.45), { fill: SH, 'fill-opacity': 0.35 }), P(ell(20.7, 17, 0.45), { fill: SH, 'fill-opacity': 0.35 }),
    ...solid(rr(16.8, 11, 3.2, 2.6, 0.9), MET, 'wm-k', 1, 0.12),
    ...solid(rr(5.2, 8.6, 13.4, 7.2, 3.3), BODY, 'wm-k', 0, 0.2),
    S('M8.8 14.7H16.6', SH, 0.5, 0.12),
    ...solid(rr(4.2, 6.6, 15.4, 2.6, 1.3), BLUE, 'wm-k', 1, 0.14),
    S('M5.4 7.5H14.6', SN, 0.5, 0.7, 'wm-shine'),
    ...solid(ell(6.4, 12.4, 4), DARK, 'wm-k', 0, 0.1, 0.3, 0.45),
    P(ell(6.4, 12.4, 2.4), { fill: BLUE }), P(ell(6.4, 12.4, 2.4), { fill: u(2) }),
    P(ell(6.4, 12.4, 1.05), { fill: DARK, 'fill-opacity': 0.7 }),
    P(ell(5.45, 11.35, 0.62), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'),
    ...solid(ell(15.9, 11.9, 0.78), LED, 'wm-deco', 2, 0, 0.1, 0.15)]
}
