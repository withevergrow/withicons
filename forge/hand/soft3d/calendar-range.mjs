// forge/hand/soft3d/calendar-range.mjs — the soft 3D desk calendar of calendar-clock (pale page with a wall, blue header
// band, two dark binder rings) whose middle row holds a date range: two raised amber day cells joined by a lighter amber
// bar, the other days as quiet grey dots. The generated one was washed out with an unclear red bar. Roles
// (calendar-range palettes): header c1, page c2, rings c4, range accent. Motion: the range wm-a (pulses at 12 15.5).
const N = 'calendar-range'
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
const HEAD = v('c1', '#3F7FE6'), PAGE = v('c2', '#EEF1F5'), RING = v('c4', '#3A404C'), AC = v('accent', '#F5A524'), DOT = v('c3', '#B6BFCC')
export default function render() {
  const cal = calendar(PAGE, HEAD, RING)
  const dots = [[6.6, 11.4], [10.2, 11.4], [13.8, 11.4], [17.4, 11.4], [6.6, 18.4], [10.2, 18.4], [13.8, 18.4]]
  const CELLS = rr(4.6, 12.9, 3.8, 3.6, [1, 1, 1, 1]) + rr(15.1, 12.9, 3.8, 3.6, [1, 1, 1, 1])
  const BAR = rr(7.6, 13.5, 8.3, 2.4, [0.8, 0.8, 0.8, 0.8])
  return [
    ['defs', {}, GR()],
    ...cal.base,
    ...dots.map(([x, y]) => fill(disc(x, y, 0.8), DOT, 'wm-k')),
    ...cal.rings,
    fill(BAR, AC, 'wm-a'), fill(BAR, SN, 'wm-a', 0.18), fill(BAR, u(1), 'wm-a'),
    fill(disc(10.2, 14.7, 0.7) + disc(13.8, 14.7, 0.7), SN, 'wm-a', 0.9),
    fill(mv(CELLS, 0.25, 0.4), AC, 'wm-a'), fill(mv(CELLS, 0.25, 0.4), SH, 'wm-a', 0.35),
    fill(CELLS, AC, 'wm-a'), fill(CELLS, u(0), 'wm-a'),
    S('M5.4 15.2V14.2C5.4 13.8 5.6 13.6 6 13.6M15.9 15.2V14.2C15.9 13.8 16.1 13.6 16.5 13.6', SN, 0.45, { 'stroke-opacity': 0.75 }, 'wm-shine'),
  ]
}
