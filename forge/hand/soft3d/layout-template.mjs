// forge/hand/soft3d/layout-template.mjs: a soft 3D app window (white page with a wall, coloured header band) holding a raised sidebar block and three content lines, replacing the frameless scattered capsules. Roles: header c1, page tint, sidebar accent, lines c3 (wm-a, they fill in).
const N = 'layout-template'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const fill = (d, c, cls = 'wm-k', o) => P(d, { fill: c, ...(o != null ? { 'fill-opacity': o } : {}) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// rounded rect, r a number or per-corner [tl, tr, br, bl]
function rr(x, y, w, h, r) {
  const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r]
  const arc = (k, X, Y) => (k ? `A${f(k)} ${f(k)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${arc(b, x + w, y + b)}V${f(y + h - c)}${arc(c, x + w - c, y + h)}H${f(x + d)}${arc(d, x, y + h - d)}V${f(y + a)}${arc(a, x + a, y)}Z`
}
// a polygon with softly rounded corners
function rpoly(pts, r) {
  const n = pts.length, out = []
  for (let i = 0; i < n; i++) {
    const p = pts[(i + n - 1) % n], c = pts[i], k = pts[(i + 1) % n]
    const a = Math.hypot(c[0] - p[0], c[1] - p[1]), b = Math.hypot(k[0] - c[0], k[1] - c[1]), ra = Math.min(r, a / 2), rb = Math.min(r, b / 2)
    out.push(`${i ? 'L' : 'M'}${q(c[0] + (p[0] - c[0]) * ra / a, c[1] + (p[1] - c[1]) * ra / a)}Q${q(c[0], c[1])} ${q(c[0] + (k[0] - c[0]) * rb / b, c[1] + (k[1] - c[1]) * rb / b)}`)
  }
  return out.join('') + 'Z'
}
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone for tubes (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light, a faint ink rim
const solid = (d, c, cls = 'wm-k', dx = 0.3, dy = 0.6, rim = 0.16) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls),
  P(d, { fill: c }, cls), P(d, { fill: u(0) }, cls), ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.3, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a thick rounded stroke (tick, chevron, numeral): wall, body, light
const tube = (d, c, w, cls = 'wm-k', dx = 0.25, dy = 0.5) => [S(mv(d, dx, dy), c, w, 1, cls), S(mv(d, dx, dy), SH, w, 0.32, cls), S(d, c, w, 1, cls), S(d, u(1), w, 1, cls)]
// a crisp list bar: softly squared ends, a wall, the face light and a glint along the top
const bar = (x0, x1, y, c, cls = 'wm-k', h = 3, r = 1.1) => [...solid(rr(x0, y - h / 2, x1 - x0, h, r), c, cls),
  S(`M${q(x0 + 1.1, y - h / 2 + 0.6)}H${f(x0 + (x1 - x0) * 0.5)}`, SN, 0.5, 0.7, 'wm-shine')]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0][2] = out[0][2].filter(g => s.includes(`#${g[1].id})`)); return out }
const HEAD = v('c1', '#EE5A3C'), PAGE = v('tint', '#F2F4F8'), SIDE = v('accent', '#F5A524'), LINE = v('c3', '#9AA6B8')
export default function render() {
  const body = rr(2.5, 3, 19, 17.5, 2.6), top = rr(2.5, 3, 19, 4.6, [2.6, 2.6, 0, 0])
  return fin([['defs', {}, GR()], ...ground(12, 21.7, 9.8),
    fill(mv(body, 0.25, 0.85), PAGE), fill(mv(body, 0.25, 0.85), SH, 'wm-k', 0.36),
    fill(body, PAGE), fill(body, u(0)),
    P(body, { fill: 'none', stroke: INK, 'stroke-width': 0.3, 'stroke-opacity': 0.14 }),
    fill(top, HEAD), fill(top, u(0)),
    S('M3.4 7.6H20.6', SH, 0.45, 0.22),
    S('M3.6 6.2C3.6 4.6 4.3 4 5.6 4H11', SN, 0.55, 0.6, 'wm-shine'),
    ...solid(rr(5, 9.9, 4.6, 8.3, 1.1), SIDE, 'wm-k', 0.2, 0.45),
    ...bar(11.6, 19, 11.1, LINE, 'wm-a', 2.2, 0.9),
    ...bar(11.6, 19, 14.4, LINE, 'wm-a', 2.2, 0.9),
    ...bar(11.6, 16.4, 17.7, LINE, 'wm-a', 2.2, 0.9),
  ])
}
