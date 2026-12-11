// forge/hand/bento/hockey.mjs — an ice hockey stick and puck: a thick angled shaft with a taped grip and a broad blade plate along the ice, and a solid puck (top face and rim) sliding beside it.
import { squircle, col as col0, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'hockey'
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
const SC = 0.62, DY = 0

const STICK = 'M15.25 2.75C15.6 2 16.75 1.9 17.4 2.6C17.75 3 17.8 3.5 17.6 4L11.75 18.25C11.25 19.5 10.25 20.25 8.75 20.25H3.75C2.9 20.25 2.4 19.5 2.75 18.75L3.1 17.9C3.4 17.25 4 17 4.75 17H9.1Z'
const TAPE = 'M15.4 4.75L17.25 5.5M14.75 6.25L16.6 7'
const BLADE_TAPE = 'M5.75 17.1V20.15M7.25 17.1V20.15'
const PUCK_SIDE = 'M14.5 17.25V18.75C14.5 19.9 16.25 20.75 18 20.75C19.75 20.75 21.5 19.9 21.5 18.75V17.25Z'
const PUCK_TOP = E(18, 17.25, 3.5, 1.6)

export default function render() {
  const out = base(STICK + PUCK_SIDE + PUCK_TOP, null, 2, 20)
  out.push(...masses([{ d: STICK, fill: 'grad' }], 'wm-k'))
  out.push(P(M(TAPE), { stroke: col('shadow'), 'stroke-width': 0.9, class: 'wm-k' }))
  out.push(P(M(BLADE_TAPE), { stroke: col('c1'), 'stroke-opacity': 0.75, 'stroke-width': 0.7, class: 'wm-k' }))
  out.push(P(M('M16.1 3.6L10.5 17.1'), { stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.45, class: 'wm-shine' }))
  // the puck (A: it slides away): a deep solid disc with a lit top face
  out.push(P(M(PUCK_SIDE + PUCK_TOP), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW * 2, class: 'wm-a' }))
  out.push(P(M(PUCK_TOP), { fill: col('c1'), 'fill-opacity': 0.75, class: 'wm-a' }))
  out.push(P(M('M15.75 16.9C16.5 16.4 17.6 16.25 18.6 16.3'), { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.5, class: 'wm-a' }))
  return out
}
