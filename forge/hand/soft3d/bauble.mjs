// forge/hand/soft3d/bauble.mjs: a round glossy Christmas ornament with a gold cap and hanging loop, a white band with gold dots across its middle and a sparkle.
const N = 'bauble'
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
const RED = v('c1', '#E5483F'), BAND = v('c2', '#EEF1F5'), GOLD = v('c3', '#E9B43A')
const BALL = ell(12, 14.2, 7.2)
const BANDP = 'M5.03 12.4Q12 14.6 18.97 12.4A7.2 7.2 0 0 1 19.1 15.4Q12 17.6 4.9 15.4A7.2 7.2 0 0 1 5.03 12.4Z'
export default function render() {
  return [['defs', {}, GR()], ...ground(12.3, 22.4, 6, 0.7),
    S(ell(12, 3.5, 1.35), GOLD, 0.95), S('M11.1 2.8A1.35 1.35 0 0 1 12.6 2.25', SN, 0.4, 0.7, 'wm-shine'),
    P(wall(BALL, 0.35, 0.5), { fill: RED }), P(wall(BALL, 0.35, 0.5), { fill: SH, 'fill-opacity': 0.3 }),
    P(BALL, { fill: RED }),
    P(BANDP, { fill: BAND }), P(BANDP, { fill: u(1) }),
    S('M5.03 12.4Q12 14.6 18.97 12.4M4.9 15.4Q12 17.6 19.1 15.4', GOLD, 0.55, 0.9),
    ...[[8.4, 14.6], [12, 15], [15.6, 14.6]].map(([x, y]) => P(ell(x, y, 0.62), { fill: GOLD })),
    P(BALL, { fill: u(2) }),
    P(BALL, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': 0.12 }),
    P(ell(9.3, 10.4, 1.7, 1.05), { fill: SN, 'fill-opacity': 0.55 }, 'wm-shine'), P(ell(7.6, 12.2, 0.45), { fill: SN, 'fill-opacity': 0.5 }, 'wm-shine'),
    ...solid(rr(9.4, 5.2, 5.2, 2.7, 0.9), GOLD, 'wm-k', 1, 0.16, 0.25, 0.35),
    S('M11 5.8V7.3M12.6 5.8V7.3', SH, 0.4, 0.25), S('M10.1 5.8V7.2', SN, 0.45, 0.7, 'wm-shine'),
    P('M19.6 3.6L20 4.8L21.2 5.2L20 5.6L19.6 6.8L19.2 5.6L18 5.2L19.2 4.8Z', { fill: GOLD }, 'wm-deco')]
}
