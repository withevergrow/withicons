// forge/hand/bento/pinata.mjs — a donkey piñata hanging from a rope: a boxy body with bright fringe stripes, a raised neck and head with two tall ears and a snout, four short legs and a tail tuft.
import { squircle, col as col0, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'pinata'
const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const col = r => (FB && FB[r] ? `var(--with-bento-${r}, ${FB[r]})` : col0(r))
const r2 = v => +v.toFixed(2)
const M = (d, dy = 0) => mapPath(d, SC, [12, 12], 0, T.CY - 12 + DY + dy)
const Y = y => r2(T.CY + DY + (y - 12) * SC)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const O = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 0 ${r2(x + r)} ${y}A${r} ${r} 0 1 0 ${r2(x - r)} ${y}Z`
const E = (x, y, rx, ry) => `M${r2(x - rx)} ${y}A${rx} ${ry} 0 1 0 ${r2(x + rx)} ${y}A${rx} ${ry} 0 1 0 ${r2(x - rx)} ${y}Z`
const P = (d, a) => ['path', { d, ...a }]

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2: y0 -> y1)
function base(fillSil, lineSil, y0, y1, extra = []) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 == null ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
      ...extra,
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fillSil) out.push(P(M(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    if (lineSil) out.push(P(M(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}
// masses that read as one silhouette: every part's deep outline first (double width, so only its outer half shows),
// then each part's shine ground and its tone over it (fill: [role, opacity] or 'grad' for the house c1 gradient)
function masses(parts, cls) {
  const c = cls ? { class: cls } : {}
  const out = [P(parts.map(p => M(p.d)).join(''), { stroke: col('shadow'), 'stroke-width': T.SW * 2, ...c })]
  for (const p of parts) {
    const d = M(p.d), k = p.cls ? { class: p.cls } : c
    out.push(P(d, { fill: col('shine'), ...k }))
    if (p.fill === 'grad') out.push(P(d, { fill: url(2), ...k }))
    else if (p.fill) out.push(P(d, { fill: col(p.fill[0]), 'fill-opacity': p.fill[1], ...k }))
  }
  return out
}
// a cubic chain [x0,y0, c1x,c1y, c2x,c2y, x1,y1, ...] sampled to points
function bez(c, n = 12) {
  const pts = []
  for (let i = 0; i + 7 < c.length; i += 6) {
    const [x0, y0, a, b, e, f, x1, y1] = c.slice(i, i + 8)
    for (let k = i ? 1 : 0; k <= n; k++) {
      const t = k / n, u = 1 - t
      pts.push([u * u * u * x0 + 3 * u * u * t * a + 3 * u * t * t * e + t * t * t * x1, u * u * u * y0 + 3 * u * u * t * b + 3 * u * t * t * f + t * t * t * y1])
    }
  }
  return pts
}
// a closed outline around a spine of points, half-width w(t) at t in [0, 1] (round ends come from the outline stroke)
function tube(pts, w) {
  const L = [], R = [], n = pts.length
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]
    let dx = b[0] - a[0], dy = b[1] - a[1]
    const l = Math.hypot(dx, dy) || 1
    dx /= l; dy /= l
    const h = w(i / (n - 1))
    L.push([pts[i][0] - dy * h, pts[i][1] + dx * h]); R.push([pts[i][0] + dy * h, pts[i][1] - dx * h])
  }
  const ring = [...L, ...R.reverse()]
  return 'M' + ring.map(p => `${r2(p[0])} ${r2(p[1])}`).join('L') + 'Z'
}
// the normal across the spine at t, half-length h (segment bands)
function band(pts, t, h) {
  const n = pts.length, i = Math.round(t * (n - 1))
  const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]
  let dx = b[0] - a[0], dy = b[1] - a[1]
  const l = Math.hypot(dx, dy) || 1
  dx /= l; dy /= l
  const p = pts[i]
  return `M${r2(p[0] - dy * h)} ${r2(p[1] + dx * h)}L${r2(p[0] + dy * h)} ${r2(p[1] - dx * h)}`
}

const FB = null
const SC = 0.62, DY = 0.6

const BODY = 'M5.5 10.75H14.75C15.85 10.75 16.5 11.4 16.5 12.5V15.5C16.5 16.6 15.85 17.25 14.75 17.25H5.5C4.4 17.25 3.75 16.6 3.75 15.5V12.5C3.75 11.4 4.4 10.75 5.5 10.75Z'
const NECK = 'M13.25 11.5V6.75C13.25 5.6 14 5 15 5H18.5C19.9 5 20.75 5.75 20.75 7C20.75 8.25 19.9 9 18.5 9H16.5V11.5Z'
const EARS = 'M14.25 5.5L13.75 2.25C13.7 1.75 14.25 1.5 14.6 1.9L16 5.25M16.5 5.25L17 2.1C17.1 1.6 17.65 1.6 17.9 2L18 5.25'
const LEGS = 'M5.5 17V20M8.25 17V20M12 17V20M14.75 17V20'
const ROPE = 'M9 0.75V10.75'
const STRIPES = 'M3.9 12.9H16.4M3.9 15.1H16.4'

export default function render() {
  const out = base(BODY + NECK, LEGS + ROPE + EARS, 5, 17)
  // the rope it hangs from, the legs and the tail tuft behind the body
  out.push(P(M(ROPE), { stroke: col('shadow'), 'stroke-width': 0.8, class: 'wm-k' }))
  out.push(P(M(LEGS), { stroke: col('shadow'), 'stroke-width': 2.4, class: 'wm-k' }))
  out.push(P(M(LEGS), { stroke: col('c4'), 'stroke-width': 1, class: 'wm-k' }))
  out.push(P(M('M4 12.25L2 13.5L2.5 15.25'), { stroke: col('shadow'), 'stroke-width': 1.1, class: 'wm-k' }))
  out.push(P(M(EARS), { fill: col('c1'), 'fill-opacity': 0.7, stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }))
  // the papier-mache body: fringe bands in the accent and c2 over the house mass
  out.push(...masses([{ d: BODY, fill: 'grad' }, { d: NECK, fill: 'grad' }], 'wm-k'))
  out.push(P(M('M3.9 12H16.4'), { stroke: col('accent'), 'stroke-opacity': 0.85, 'stroke-width': 1.1, class: 'wm-k' }))
  out.push(P(M('M3.9 14H16.4'), { stroke: col('c2'), 'stroke-opacity': 0.85, 'stroke-width': 1.1, class: 'wm-k' }))
  out.push(P(M('M3.9 16H16.4'), { stroke: col('c3'), 'stroke-opacity': 0.85, 'stroke-width': 1.1, class: 'wm-k' }))
  out.push(P(M('M13.4 7.5H16.4'), { stroke: col('accent'), 'stroke-opacity': 0.85, 'stroke-width': 1.1, class: 'wm-k' }))
  out.push(P(M(O(17.6, 6.6, 0.75)), { fill: col('shadow'), class: 'wm-k' }))
  return out
}
