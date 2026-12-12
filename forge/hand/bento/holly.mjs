// forge/hand/bento/holly.mjs — two spiky holly leaves spreading down and out from the stalk, each with a clear midrib, and three berries clustered on top, on the house bento tile (replaces the generated drawing, which read badly at 24px).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const M = (d, dy = 0) => mapPath(d, T.S, [12, 12], 0, T.CY - 12 + dy)
const Y = y => +(T.CY + (y - 12) * T.S).toFixed(2)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const dot = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const r2 = v => Math.round(v * 100) / 100

// the house tile (tint squircle, c1 wash, faint edge, hairline top highlight), plus the glyph-mass gradient over y0..y1
// when the drawing uses it
function tile(y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  return [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 === undefined ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
    ]],
    ['path', { d: TILE, fill: col('tint'), class: 'wm-deco' }],
    ['path', { d: TILE, fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }],
    ['path', { d: TOP, stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }],
  ]
}
// soft drop shadow, then a tight contact shadow, under the glyph silhouette
function shadow(out, sil) {
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    out.push(['path', { d: M(sil, dy), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }])
  }
}

const NAME = 'holly'

// glyph, on the 24 grid: two spiky holly leaves spreading down and out from the stalk, each with a clear midrib,
// and three berries clustered on top. A leaf is built along its axis: spike points on each side joined by concave
// scallops (quadratic curves pulled in toward the axis), so every spike is a crisp point.
const leaf = (bx, by, tx, ty, w) => {
  const L = Math.hypot(tx - bx, ty - by), ux = (tx - bx) / L, uy = (ty - by) / L, nx = -uy, ny = ux
  const P = (t, o) => [bx + ux * L * t + nx * o, by + uy * L * t + ny * o]
  const f = p => `${r2(p[0])} ${r2(p[1])}`
  const side = sg => [[0.2, 0.62], [0.47, 1], [0.74, 0.86]].map(([t, k]) => P(t, sg * w * k))
  const A = [P(0, 0), ...side(1), P(1, 0)], B = [...side(-1).reverse(), P(0, 0)]
  const pts = [...A, ...B]
  let d = `M${f(pts[0])}`
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1], q = pts[i]
    // control point: the chord midpoint pulled toward the axis (a scallop); the first and last legs bulge out
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const ax = bx + ux * ((m[0] - bx) * ux + (m[1] - by) * uy), ay = by + uy * ((m[0] - bx) * ux + (m[1] - by) * uy)
    const k = (i === 1 || i === pts.length - 1) ? -0.35 : 0.42
    d += `Q${r2(m[0] + (ax - m[0]) * k)} ${r2(m[1] + (ay - m[1]) * k)} ${f(q)}`
  }
  return { d: d + 'Z', rib: `M${f(P(0.08, 0))}L${f(P(0.86, 0))}` }
}
const LL = leaf(11, 10.25, 2.25, 19, 3.5), RL = leaf(13, 10.25, 21.75, 19, 3.5)
const BACK = dot(9.9, 8.25, 2.15) + dot(14.1, 8.25, 2.15)
const FRONT = dot(12, 5.25, 2.15)
const LIGHTS = dot(9.25, 7.6, 0.55) + dot(13.45, 7.6, 0.55) + dot(11.35, 4.6, 0.55)

export default function render() {
  const out = tile()
  shadow(out, LL.d + RL.d + BACK + FRONT)
  for (const F of [LL, RL]) {
    out.push(['path', { d: M(F.d), fill: col('shine') }])
    out.push(['path', { d: M(F.d), fill: col('c1'), 'fill-opacity': 0.62 }])
    out.push(['path', { d: M(F.rib), stroke: col('shadow'), 'stroke-opacity': 0.85, 'stroke-width': T.SW * 0.6 }])
    out.push(['path', { d: M(F.d), stroke: col('shadow'), 'stroke-width': T.SW }])
  }
  // berries in the accent (A part: they pulse), the top one in front
  for (const B of [BACK, FRONT]) {
    out.push(['path', { d: M(B), fill: col('accent'), class: 'wm-a' }])
    out.push(['path', { d: M(B), stroke: col('shadow'), 'stroke-width': T.SW * 0.7, class: 'wm-a' }])
  }
  out.push(['path', { d: M(LIGHTS), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }])
  return out
}
