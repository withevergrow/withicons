// forge/hand/bento/squirrel.mjs — a squirrel sitting up facing right: a big S-curved bushy tail plate rising behind a compact upright body, a round head with a pointed ear, an eye and nose, a front paw and a foot.
import { squircle, col as col0, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'squirrel'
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
const SC = 0.64, DY = 0

const TAIL = 'M11 20.75C6.5 20.75 3.25 18.25 3.25 13.75C3.25 10.5 5.25 9 5.25 6.5C5.25 4.25 7 2.75 9.25 2.75C11.75 2.75 13 4.75 12.25 6.75C11.6 8.4 9.5 8.25 9.25 10C9 11.75 11.25 13 11.25 16Z'
const BODY = 'M15.25 20.75C11.75 20.75 10.25 19 10.25 16.5C10.25 13.5 12 11.5 14.5 11.5C17.25 11.5 18.5 13.75 18.5 16.5C18.5 19 17.5 20.75 15.25 20.75Z'
const HEAD = 'M15.5 12.75C13.25 12.75 12 11.25 12 9.25C12 7.25 13.5 5.75 15.5 5.75C17.25 5.75 18.25 6.75 19.25 8.25L20.5 9.6C21 10.25 20.75 11 20 11.25C18.75 11.6 17.75 12.75 15.5 12.75Z'
const EAR = 'M13.75 7L14 3.5C14.1 3 14.6 2.9 14.9 3.3L16.5 6.25Z'
const PAW = E(18.25, 14.5, 1.35, 1.05)
const FOOT = E(17.25, 20.25, 2.25, 1)

export default function render() {
  const out = base(TAIL + BODY + HEAD + EAR + FOOT, null, 5, 21)
  // the tail behind, a deeper tone with a soft lit curl
  out.push(...masses([{ d: TAIL, fill: ['c1', 0.62] }], 'wm-k'))
  out.push(P(M('M5.6 16.5C4.9 13.75 6.4 11.75 6.9 9.75C7.4 7.75 7 5.75 9 4.75'), { stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.6, class: 'wm-shine' }))
  out.push(...masses([{ d: EAR, fill: 'grad' }, { d: BODY, fill: 'grad' }, { d: HEAD, fill: 'grad' }, { d: FOOT, fill: 'grad' }], 'wm-k'))
  // belly line, eye, nose
  out.push(P(M('M13 15C12.6 16.6 13 18.4 14.25 19.4'), { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.5, class: 'wm-shine' }))
  out.push(P(M(O(16.4, 8.9, 0.95)), { fill: col('shadow') }))
  out.push(P(M(O(20.35, 10.15, 0.75)), { fill: col('accent') }))
  return out
}
