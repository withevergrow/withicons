// forge/hand/christmas/shrimp.mjs — a curled cranberry shrimp: a segmented body arching from a round head (eye,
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
// two long antennae) down to a three-lobed fan tail, with small swimmerets inside the curl. Replaces the generated
// gold coil that read as a snail. Roles: body c1, segments shadow, eye shine/ink, outline ink, sparkle accent.
const NAME = 'shrimp'
const CX = 11.6, CY = 12.6, R = 5.3
const pt = (deg, r = R) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)]
const A0 = -22, A1 = -238
const hw = t => 2.55 - 1.5 * Math.pow(t, 0.85)
const at = deg => (deg - A0) / (A1 - A0)
export default function render() {
  const line = []
  for (let i = 0; i <= 46; i++) line.push(pt(A0 + (A1 - A0) * i / 46))
  const body = ribbon(line, hw, true, false)
  // fan tail at the end, opening along the direction of travel
  const e = pt(A1), th = A1 * Math.PI / 180, d = [Math.sin(th), -Math.cos(th)], nn = [Math.cos(th), Math.sin(th)]
  const F = (a, b) => [e[0] - d[0] * 0.6 + d[0] * a + nn[0] * b, e[1] - d[1] * 0.6 + d[1] * a + nn[1] * b]
  const fan = poly([F(0, 1.1), F(3.3, 2.9), F(2.9, 1), F(4.1, 0), F(2.9, -1), F(3.3, -2.9), F(0, -1.1)])
  const ribs = `M${P(...F(0.6, 0.2))}L${P(...F(2.5, 1.6))}M${P(...F(0.6, -0.2))}L${P(...F(2.5, -1.6))}`
  let seg = ''
  for (const a of [-68, -104, -140, -174, -206]) { const w = hw(at(a)) * 0.85; seg += `M${P(...pt(a, R - w))}L${P(...pt(a, R + w))}` }
  let legs = ''
  for (const a of [-95, -135, -175]) { const w = hw(at(a)); legs += `M${P(...pt(a + 4, R - w + 0.2))}L${P(...pt(a - 6, R - w - 1.1))}` }
  const eye = pt(-32, R + 1.2)
  return [
    ['defs', {}, [light(0, 6, 4, 13, 21)]],
    ['path', { d: 'M17.9 9.2C19.4 7.6 20.6 5.6 21.1 2.9M17 8.4C17.9 6.6 18.1 4.7 17.6 2.8', fill: 'none', stroke: C.ink, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    cased(legs, 0.7, 'wm-k'),
    stroke(legs, C.c1, 0.7, 'wm-k'),
    ['path', { d: fan, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: ribs, fill: 'none', stroke: C.shadow, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: fan, fill: url(0), class: 'wm-shine' }],
    ['path', { d: poly(body), fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: seg, fill: 'none', stroke: C.shadow, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: poly(body), fill: url(0), class: 'wm-shine' }],
    ['path', { d: ell(eye[0], eye[1], 0.85), fill: C.shine, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: ell(eye[0] + 0.15, eye[1] + 0.05, 0.42), fill: C.ink, class: 'wm-k' }],
    sparkle(4.4, 4.6, 1.5),
  ]
}
