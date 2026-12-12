// forge/hand/bento/ham.mjs — a roast ham leg: a big rounded meat plate (lit top, deeper base) tapering to a cut ring at the shank, then a pale bone with a two-knob end pointing up-right.
import { squircle, col as col0, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'ham'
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
const SC = 0.62, DY = 0.5

const MEAT = 'M4.25 15.5C3.25 11.25 6 7.25 10.5 7C12.25 6.9 13.5 7.4 14.5 8.25L15.75 9.5C16.5 10.4 16.6 11.5 16 12.6C15 14.6 14.25 16.75 12.25 18.75C9.25 21.4 5.25 19.75 4.25 15.5Z'
const CUT = E(15.4, 9.75, 1.55, 1.55)
const BONE = 'M15.75 8.75L18.25 6.25'
const KNOB = O(18.25, 4.6, 1.65) + O(19.9, 6.25, 1.65)

export default function render() {
  const out = base(MEAT + KNOB, BONE, 7, 20)
  // the bone and its knobs (A: the part that wiggles), behind the cut
  out.push(P(M(BONE), { stroke: col('shadow'), 'stroke-width': 3.3, class: 'wm-a' }))
  out.push(P(M(KNOB), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW * 2, class: 'wm-a' }))
  out.push(P(M(BONE), { stroke: col('shine'), 'stroke-width': 1.1, class: 'wm-a' }))
  out.push(P(M(KNOB), { fill: col('shine'), class: 'wm-a' }))
  out.push(P(M(KNOB), { fill: col('c4'), 'fill-opacity': 0.35, class: 'wm-a' }))
  // the meat: a deep c1 mass, a pale fat rim along the top, a glossy highlight
  out.push(...masses([{ d: MEAT, fill: ['c1', 0.7] }], 'wm-k'))
  out.push(P(M('M5.5 12.5C6.25 9.75 8.5 8.25 11 8.25C12.5 8.25 13.5 8.75 14.25 9.4'), { stroke: col('shine'), 'stroke-opacity': 0.55, 'stroke-width': 0.9, class: 'wm-k' }))
  out.push(P(M('M6.4 14.5C6.5 13.25 7.1 12.25 8 11.6'), { stroke: col('shine'), 'stroke-opacity': 0.95, 'stroke-width': 0.6, class: 'wm-shine' }))
  // the cut ring where the shank leaves the meat: pale ring around the bone end
  out.push(P(M(CUT), { fill: col('shine'), stroke: col('shadow'), 'stroke-width': 0.8, class: 'wm-k' }))
  out.push(P(M(O(15.4, 9.75, 0.7)), { fill: col('c4'), class: 'wm-k' }))
  return out
}
