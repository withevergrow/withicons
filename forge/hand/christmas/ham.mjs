// forge/hand/christmas/ham.mjs — a glazed Christmas ham: a cranberry pear-shaped leg tapering to a cream shank bone,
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
// gold diamond scoring with cloves, a small holly sprig on top. Replaces the generated red blob that read as an apple.
// Roles: meat c1, glaze c3, bone c4, cloves ink, holly c2/c1, sparkle accent. Motion: bone wm-a (wiggles at its base).
const NAME = 'ham'
const BODY = 'M14.6 7.1C12.2 6.6 8.1 7.3 5.4 10C2.7 12.7 2.9 17.1 5.1 19.3C7.3 21.5 11.7 21.3 14.4 18.6C17.1 15.9 17.6 11.8 16.9 9.4Z'
const BONE = poly([[14.9, 9.3], [17.75, 6.45], [18.75, 7.45], [15.9, 10.3]])
// a diamond scoring inside the round end
function scoring() {
  const cx = 9.7, cy = 14.4, r = 4.7, g = 2.3, segs = [], dots = []
  for (const [dx, dy] of [[0.707, 0.707], [0.707, -0.707]]) {
    for (let k = -2; k <= 2; k++) {
      const o = k * g, h = Math.sqrt(Math.max(0, r * r - o * o)) - 0.5
      if (h < 0.8) continue
      const ox = cx - dy * o, oy = cy + dx * o
      segs.push(`M${P(ox - dx * h, oy - dy * h)}L${P(ox + dx * h, oy + dy * h)}`)
    }
  }
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
    if (Math.abs(a) + Math.abs(b) > 1) continue
    // lattice points: o1 = a*g along one normal, o2 = b*g along the other
    const x = cx + (-0.707 * a * g) + (0.707 * b * g) * 1, y = cy + (0.707 * a * g) + (0.707 * b * g)
    dots.push(ell(x, y, 0.32))
  }
  return { lines: segs.join(''), dots: dots.join('') }
}
export default function render() {
  const s = scoring()
  return [
    ['defs', {}, [light(0, 3.5, 7, 12, 21.5), light(1, 14.5, 4.5, 19.5, 10.5)]],
    // the shank bone: shaft and a double knob, cased as one piece
    ['path', { d: BONE + ell(17.65, 5.35, 1.1) + ell(19.85, 7.55, 1.1), fill: 'none', stroke: C.ink, 'stroke-width': 1.2, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ...[BONE, ell(17.65, 5.35, 1.1), ell(19.85, 7.55, 1.1)].flatMap(d => [['path', { d, fill: C.c4, class: 'wm-a' }], ['path', { d, fill: url(1), class: 'wm-a' }]]),
    ['path', { d: BODY, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: s.lines, fill: 'none', stroke: C.c3, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: s.dots, fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M15.9 10.1L14.3 8.2', fill: 'none', stroke: C.shadow, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-shine' }],
    ['path', { d: 'M4.9 14.2C5 12.3 6.1 10.5 7.9 9.4', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-shine' }],
    ...holly(10.6, 7.3, 0.85),
    sparkle(4.3, 4.8, 1.5),
  ]
}
