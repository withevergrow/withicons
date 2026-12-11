// forge/hand/bento/plumbob.mjs — a floating green crystal on the house tile: a tall slim double pyramid seen slightly turned (lit lime left facets, deep right facets, a centre ridge and a girdle), with a highlight edge and a twinkle.
import { squircle, col as col0, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'plumbob'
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

const FB = { ink: '#06300F', c1: '#2FB33A', c2: '#B6F24A', c3: '#0B6B1E', c4: '#7EE05A', tint: '#E6FBD8', accent: '#D9FF7A', shadow: '#053A12', shine: '#E8FFB0', edge: '#FFFFFF' }
const SC = 0.67, DY = 0

// on the 24 grid: apex, girdle (left, front, right: the front point a touch low, the gem is turned), bottom tip
const A = [12.5, 1.25], L = [6.5, 14], F = [13.25, 15.1], R = [17.75, 13.75], B = [12.5, 22.5]
const pt = p => `${p[0]} ${p[1]}`
const tri = (a, b, c) => `M${pt(a)}L${pt(b)}L${pt(c)}Z`
const GEM = `M${pt(A)}L${pt(R)}L${pt(B)}L${pt(L)}Z`

export default function render() {
  const g = (i, x1, y1, x2, y2, s) => lin(i, x1, y1, x2, y2, s)
  const extra = [
    // upper-left facet: lime highlight to mid green
    g(3, 9, Y(4), 11, Y(14), [stop(0, 'c2'), stop(1, 'c4')]),
    // upper-right facet: mid green deepening
    g(4, 13, Y(3), 15, Y(14), [stop(0, 'c4'), stop(1, 'c1')]),
    // lower-left: mid green to deep
    g(5, 0, Y(14), 0, Y(22), [stop(0, 'c1'), stop(1, 'c3')]),
  ]
  const out = base(GEM, null, null, null, extra)
  // outline under, facets over
  out.push(P(M(GEM), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW * 2 }))
  out.push(P(M(tri(A, L, F)), { fill: url(3) }))
  out.push(P(M(tri(A, F, R)), { fill: url(4) }))
  out.push(P(M(tri(L, F, B)), { fill: url(5) }))
  out.push(P(M(tri(F, R, B)), { fill: col('c3') }))
  // inner edges: the centre ridge and the girdle, a lighter seam
  out.push(P(M(`M${pt(A)}L${pt(F)}L${pt(B)}M${pt(L)}L${pt(F)}L${pt(R)}`), { stroke: col('shine'), 'stroke-opacity': 0.55, 'stroke-width': 0.4 }))
  // highlight edge along the lit upper-left side, and a glint
  out.push(P(M('M11.6 4.4L8.4 12.9'), { stroke: col('shine'), 'stroke-opacity': 0.95, 'stroke-width': 0.55, class: 'wm-shine' }))
  // a four-point twinkle beside the gem
  out.push(P(M('M19.25 3.5C19.4 4.75 19.75 5.1 21 5.25C19.75 5.4 19.4 5.75 19.25 7C19.1 5.75 18.75 5.4 17.5 5.25C18.75 5.1 19.1 4.75 19.25 3.5Z'), { fill: col('accent'), stroke: col('c1'), 'stroke-width': 0.3, class: 'wm-deco' }))
  return out
}
