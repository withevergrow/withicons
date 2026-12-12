// forge/hand/soft3d/calendar-cog.mjs — the soft 3D desk calendar of calendar-clock (pale page with a wall, red header band,
// two dark binder rings, red date dots) with a big amber cog badge on its bottom-right corner. The generated one was a
// washed-out white block with a harsh base and a tiny cog. Roles (calendar-cog palettes): page c1, header and dots c2,
// rings c3, cog accent. Motion: the cog wm-a (spins around 17 17).
const N = 'calendar-cog'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a thick rounded tube along a (curved) path: wall, body, light
const tube = (d, c, w, cls, g = 1, dx = 0.35, dy = 0.45, sh = 0.3) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
// rounded rect with per-corner radii [tl, tr, br, bl]
function rr(x, y, w, h, [a, b, c, d]) {
  const arc = (r, X, Y) => (r ? `A${f(r)} ${f(r)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${arc(b, x + w, y + b)}V${f(y + h - c)}${arc(c, x + w - c, y + h)}H${f(x + d)}${arc(d, x, y + h - d)}V${f(y + a)}${arc(a, x + a, y)}Z`
}
const fill = (d, c, cls, o) => P(d, { fill: c, ...(o ? { 'fill-opacity': o } : {}) }, cls)
const ring = x => rr(x, 2.5, 1.9, 4.4, [0.95, 0.95, 0.95, 0.95])
// the desk calendar shared with calendar-clock: a pale page with a wall, a coloured header band, two binder rings
function calendar(page, head, rings, body = rr(3, 4.6, 17.5, 15.4, [2.4, 2.4, 2.4, 2.4])) {
  const top = rr(3, 4.6, 17.5, 3.9, [2.4, 2.4, 0, 0])
  return {
    base: [
      ...ground(12, 21.6, 9.6),
      fill(mv(body, 0, 0.9), page, 'wm-k'), fill(mv(body, 0, 0.9), SH, 'wm-k', 0.36),
      fill(body, page, 'wm-k'), fill(body, u(0), 'wm-k'),
      fill(top, head, 'wm-k'), fill(top, u(0), 'wm-k'),
      S('M3.9 7.2C3.7 5.5 4.8 4.9 6.2 4.9H12', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'),
      S('M3.4 8.5H20.1', SH, 0.5, { 'stroke-opacity': 0.25 }, 'wm-k'),
      S('M3.45 9.6V17.8', SN, 0.5, { 'stroke-opacity': 0.35 }, 'wm-shine'),
    ],
    rings: [
      fill(ring(6.4) + ring(14.6), SH, 'wm-k', 0.45),
      fill(ring(6.2) + ring(14.4), rings, 'wm-k'), fill(ring(6.2), u(0), 'wm-k'), fill(ring(14.4), u(0), 'wm-k'),
      S('M7.05 3.5V5.4M15.25 3.5V5.4', SN, 0.4, { 'stroke-opacity': 0.5 }, 'wm-shine'),
    ],
  }
}
const disc = (cx, cy, r) => ell(cx, cy, r)
const PAGE = v('c1', '#EEF1F5'), HEAD = v('c2', '#E5483F'), RING = v('c3', '#3A404C'), COG = v('accent', '#F5A524')
function cog(cx, cy, ro, ri, n) {
  const pts = []
  for (let i = 0; i < n; i++) { const a = i * 360 / n
    for (const [da, r] of [[-22, ri], [-11, ro], [11, ro], [22, ri]]) { const t = (a + da) * Math.PI / 180; pts.push(q(cx + r * Math.cos(t), cy + r * Math.sin(t))) } }
  return 'M' + pts.join('L') + 'Z'
}
export default function render() {
  const cal = calendar(PAGE, HEAD, RING)
  const dots = [[6.6, 11.8], [10.2, 11.8], [13.8, 11.8], [17.4, 11.8], [6.6, 15.2], [10.2, 15.2], [6.6, 18.4]]
  const G = cog(16.9, 16.9, 5, 3.85, 8), HOLE = disc(16.9, 16.9, 1.55)
  return [
    ['defs', {}, GR()],
    ...cal.base,
    ...dots.map(([x, y]) => fill(disc(x, y, 0.85), HEAD, 'wm-k')),
    ...cal.rings,
    // cog badge: wall, face with a hole, light, rim
    P(mv(G, 0.35, 0.5) + mv(HOLE, 0.35, 0.5), { fill: COG, 'fill-rule': 'evenodd', stroke: COG, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }, 'wm-a'),
    P(mv(G, 0.35, 0.5) + mv(HOLE, 0.35, 0.5), { fill: SH, 'fill-opacity': 0.35, 'fill-rule': 'evenodd' }, 'wm-a'),
    P(G + HOLE, { fill: COG, 'fill-rule': 'evenodd', stroke: COG, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }, 'wm-a'),
    P(G + HOLE, { fill: u(0), 'fill-rule': 'evenodd' }, 'wm-a'),
    S(disc(16.9, 16.9, 2.7), SH, 0.45, { 'stroke-opacity': 0.22 }, 'wm-a'),
    S('M13.1 15.2A4.1 4.1 0 0 1 15.2 13.1', SN, 0.6, { 'stroke-opacity': 0.7 }, 'wm-shine'),
  ]
}
