// forge/hand/christmas/move-diagonal.mjs — a cranberry two-headed diagonal arrow in the 2.5u round-ended weight of the
import { C, num } from '../../styles/_christmas-core.mjs'

const id = n => `wg-christmas-${NAME}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (x, y) => `${num(x)} ${num(y)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const ell = (cx, cy, rx, ry = rx) => `M${P(cx - rx, cy)}a${num(rx)} ${num(ry)} 0 1 0 ${num(2 * rx)} 0a${num(rx)} ${num(ry)} 0 1 0 ${num(-2 * rx)} 0z`
const rr = (x0, y0, x1, y1, r) => `M${P(x0 + r, y0)}H${num(x1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1, y0 + r)}V${num(y1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1 - r, y1)}H${num(x0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0, y1 - r)}V${num(y0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0 + r, y0)}Z`
// the style's shared light: warm shine from the upper left, shade pooling low
const light = (n, x1, y1, x2, y2) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
  [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]]
const snowG = (n, y1, y2) => ['linearGradient', { id: id(n), x1: 0, y1, x2: 0, y2, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]]
// a snow cap resting on the surface top(x) between xa and xb: thick in the middle, thinning to nothing, soft drips
function snow(xa, xb, top, { up = 1.1, dn = 0.7, drips = [], ph = 0.7, maxDn = 1.2 } = {}) {
  const n = 24, U = [], L = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = xa + (xb - xa) * t, e = Math.pow(Math.sin(Math.PI * t), 0.45)
    let d = dn * e * (1 + 0.16 * Math.sin(x * 2.1 + ph))
    for (const [cx, w, l] of drips) { const u = (x - cx) / w; if (Math.abs(u) < 1) d = Math.max(d, (dn + l * Math.sqrt(1 - u * u)) * e) }
    U.push([x, top(x) - up * e * (1 + 0.08 * Math.sin(x * 1.4 + ph))]); L.push([x, top(x) + Math.min(d, maxDn)])
  }
  return [...U, ...L.reverse().slice(1, -1)]
}
const snowNodes = (cap, n, cls = 'wm-deco') => [
  ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: cls }],
  ['path', { d: poly(cap), fill: url(n), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: cls }],
]
// an ink-cased stroke: ink underneath, colour on top (several strokes cased together read as one piece)
const cased = (d, w, cls) => ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': num(w + 1.2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const stroke = (d, col, w, cls, extra = {}) => ['path', { d, fill: 'none', stroke: col, 'stroke-width': num(w), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...extra }]
// one gold four-point sparkle
const sparkle = (x, y, r) => { const q = r * 0.22; return ['path', { d: `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z`, fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }] }
// the style's holly sprig: two leaves and three berries
const holly = (x, y, s = 1) => [
  ['path', { d: `M${P(x, y)}q${num(-1 * s)} ${num(-1.1 * s)} ${num(-2.2 * s)} ${num(-0.5 * s)}q${num(0.5 * s)} ${num(1.2 * s)} ${num(2.2 * s)} ${num(0.5 * s)}zM${P(x, y)}q${num(s)} ${num(-1.1 * s)} ${num(2.2 * s)} ${num(-0.5 * s)}q${num(-0.5 * s)} ${num(1.2 * s)} ${num(-2.2 * s)} ${num(0.5 * s)}z`, fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ['path', { d: ell(x - 0.45 * s, y + 0.15 * s, 0.55 * s) + ell(x + 0.45 * s, y + 0.15 * s, 0.55 * s) + ell(x, y - 0.55 * s, 0.55 * s), fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
]
// sample a chain of cubic beziers [c1x c1y c2x c2y x y] starting at p0
function bez(p0, segs, n = 14) {
  const out = [p0]; let a = p0
  for (const [x1, y1, x2, y2, x, y] of segs) {
    for (let i = 1; i <= n; i++) {
      const t = i / n, u = 1 - t
      out.push([u * u * u * a[0] + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x, u * u * u * a[1] + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y])
    }
    a = [x, y]
  }
  return out
}
// a tapered body along a centreline: hw(t) half width (t = 0..1 by length), optional round caps
function ribbon(pts, hw, cap0 = false, cap1 = false) {
  const n = pts.length, L = [0]
  for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  const tot = L[n - 1], left = [], right = [], T = []
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]
    const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, tx = dx / m, ty = dy / m, w = hw(L[i] / tot)
    T.push([tx, ty, w])
    left.push([pts[i][0] - ty * w, pts[i][1] + tx * w]); right.push([pts[i][0] + ty * w, pts[i][1] - tx * w])
  }
  const cap = (i, s) => {
    const out = [], [tx, ty, w] = T[i], [px, py] = pts[i]
    for (let k = 1; k < 8; k++) {
      const f = k / 8 * Math.PI, c = Math.cos(f), sn = Math.sin(f)
      const dx = s * (-ty * c + tx * sn), dy = s * (tx * c + ty * sn)
      out.push([px + dx * w, py + dy * w])
    }
    return out
  }
  return [...left, ...(cap1 ? cap(n - 1, 1) : []), ...right.reverse(), ...(cap0 ? cap(0, -1) : [])]
}
// hand-drawn arrows: two equal open chevron heads joined by a shaft of the same weight, one thin snow line on the upper
// head's top arm only. Replaces the generated arrow with thin stems and snow crowding a head.
// Roles: arrow c1 with the shared light, outline ink, snow shine->tint. Motion: one piece (zoom / nudge).
const NAME = 'move-diagonal'
const ARROW = 'M11.25 6H18V12.75M18 6L6 18M6 11.25V18H12.75'
// a snow band lying on the straight top edge y = 4.75 between xa and xb, two soft drips
function band(xa, xb, up, dn, drips, sh = false) {
  const top = [], bot = [], N = 22
  for (let i = 0; i <= N; i++) {
    const s = i / N, w = Math.pow(Math.max(0, Math.min(1, s / 0.16, (1 - s) / 0.3)), 0.55)
    let d = 0
    for (const [ds, len, wid] of drips) { const t = (s - ds) / wid; if (Math.abs(t) < 1) d += len * Math.pow(1 - t * t, 1.5) }
    const x = xa + (xb - xa) * s
    top.push([x, sh ? 4.75 + dn * w + d : 4.75 - up * w]); bot.push([x, sh ? 4.75 + dn * w + d + 0.45 * w : 4.75 + dn * w + d])
  }
  return poly(top.concat(bot.reverse()))
}
export default function render() {
  const dr = [[0.34, 0.4, 0.12], [0.66, 0.3, 0.1]]
  return [
    ['defs', {}, [light(0, 4.75, 4.75, 12.7, 19.25), snowG(1, 3.9, 5.9)]],
    cased(ARROW, 2.5, 'wm-k'),
    stroke(ARROW, C.c1, 2.5, 'wm-k'),
    stroke(ARROW, url(0), 2.5, 'wm-shine'),
    ['path', { d: band(18.3, 11.4, 0.8, 0.55, dr, true), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
    ['path', { d: band(18.3, 11.4, 0.8, 0.55, dr), fill: url(1), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
