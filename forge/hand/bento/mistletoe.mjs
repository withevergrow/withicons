// forge/hand/bento/mistletoe.mjs — a hanging sprig, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'mistletoe'

// glyph, on the 24 grid: a hanging sprig. A ribbon bow at the top, a short stem, two smooth oval leaves drooping down
// and out from the fork, and three white berries clustered in the fork. Round leaves and white berries keep it
// apart from holly (spiky leaves, red berries).
const BOW = 'M12 4C10 0.75 6 1 6.25 3.5C6.5 5.5 10 5.25 12 4Z' + 'M12 4C14 0.75 18 1 17.75 3.5C17.5 5.5 14 5.25 12 4Z'
const TAILS = 'M11.4 4.6L9.5 7.25M12.6 4.6L14.5 7.25'
const KNOT = dot(12, 4, 1.15)
const STEM = 'M12 5V14'
const ell = (cx, cy, rx, ry, rot) => {
  const a = rot * Math.PI / 180, x = r2(cx + Math.cos(a) * rx), y = r2(cy + Math.sin(a) * rx), x2 = r2(cx - Math.cos(a) * rx), y2 = r2(cy - Math.sin(a) * rx)
  return { d: `M${x} ${y}A${rx} ${ry} ${rot} 1 1 ${x2} ${y2}A${rx} ${ry} ${rot} 1 1 ${x} ${y}Z`, rib: `M${r2(cx + Math.cos(a) * rx * 0.6)} ${r2(cy + Math.sin(a) * rx * 0.6)}L${r2(cx - Math.cos(a) * rx * 0.6)} ${r2(cy - Math.sin(a) * rx * 0.6)}` }
}
const LL = ell(7.85, 12.5, 4.6, 2.5, -27), RL = ell(16.15, 12.5, 4.6, 2.5, 27)
const BACK = dot(9.9, 17, 2.05) + dot(14.1, 17, 2.05)
const FRONT = dot(12, 19.75, 2.05)
const LIGHTS = dot(9.25, 16.35, 0.5) + dot(13.45, 16.35, 0.5) + dot(11.35, 19.1, 0.5)

export default function render() {
  const out = tile()
  shadow(out, BOW + LL.d + RL.d + BACK + FRONT)
  out.push(['path', { d: M(STEM), stroke: col('shadow'), 'stroke-width': T.SW }])
  // leaves: the house duotone, a soft centre vein
  for (const F of [LL, RL]) {
    out.push(['path', { d: M(F.d), fill: col('shine') }])
    out.push(['path', { d: M(F.d), fill: col('c1'), 'fill-opacity': 0.58 }])
    out.push(['path', { d: M(F.rib), stroke: col('shine'), 'stroke-opacity': 0.75, 'stroke-width': 0.45, class: 'wm-shine' }])
    out.push(['path', { d: M(F.d), stroke: col('shadow'), 'stroke-width': T.SW }])
  }
  // the bow, in the accent
  out.push(['path', { d: M(TAILS), stroke: col('shadow'), 'stroke-width': T.SW * 0.8 }])
  out.push(['path', { d: M(BOW), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW * 0.8 }])
  out.push(['path', { d: M(KNOT), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW * 0.7 }])
  // white berries (S part: they pulse), the front one over the two behind
  for (const B of [BACK, FRONT]) {
    out.push(['path', { d: M(B), fill: col('shine'), class: 'wm-s' }])
    out.push(['path', { d: M(B), fill: col('c4'), 'fill-opacity': 0.35, stroke: col('shadow'), 'stroke-width': T.SW * 0.55, class: 'wm-s' }])
  }
  out.push(['path', { d: M(LIGHTS), fill: col('shine'), class: 'wm-shine' }])
  return out
}
