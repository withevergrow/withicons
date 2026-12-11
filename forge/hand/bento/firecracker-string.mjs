// forge/hand/bento/firecracker-string.mjs — a string of firecrackers: a cord from a top loop with three fat red crackers tied on in a herringbone (left, right, left), each a rounded tube with a lit edge and a gold paper band, and a curled fuse ending in one spark (the generated row of hanging cans read as a rack of bottles).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'firecracker-string'
const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const M = (d, dy = 0) => mapPath(d, T.S, [12, 12], 0, T.CY - 12 + dy)
const Y = y => +(T.CY + (y - 12) * T.S).toFixed(2)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const r2 = v => Math.round(v * 100) / 100
const dot = (cx, cy, r) => `M${r2(cx + r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx - r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx + r)} ${r2(cy)}Z`

// the house tile (tint squircle, c1 wash, faint edge, hairline top highlight) and the glyph-mass gradient over y0..y1
// (when the drawing uses it), plus any extra gradients
function tile(y0, y1, extra = []) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  return [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 === undefined ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.55)])]),
      ...extra,
    ]],
    ['path', { d: TILE, fill: col('tint'), class: 'wm-deco' }],
    ['path', { d: TILE, fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }],
    ['path', { d: TOP, stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }],
  ]
}
// soft drop shadow, then a tight contact shadow, under the glyph (fill silhouette + stroked lines, stroke width sw)
function shadow(out, fills, lines = '', sw = T.SW) {
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fills) out.push(['path', { d: M(fills, dy), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }])
    if (lines) out.push(['path', { d: M(lines, dy), stroke: col('shadow'), 'stroke-width': r2(sw + w), 'stroke-opacity': op, class: 'wm-shadow' }])
  }
}

// a cracker: a rounded tube from the cord (12, y) hanging down and out at ANG below the horizontal, LEN long, W thick
const ANG = 24 * Math.PI / 180, LEN = 8.25, W = 4.75, R = 1.25
function cracker(y, side) {
  const ux = side * Math.cos(ANG), uy = Math.sin(ANG), px = -uy * side, py = ux * side
  const P = (u, v) => `${r2(12 + u * ux + v * px)} ${r2(y + u * uy + v * py)}`
  const h = W / 2
  return {
    body: `M${P(R, -h)}L${P(LEN - R, -h)}A${R} ${R} 0 0 1 ${P(LEN, R - h)}L${P(LEN, h - R)}A${R} ${R} 0 0 1 ${P(LEN - R, h)}` +
      `L${P(R, h)}A${R} ${R} 0 0 1 ${P(0, h - R)}L${P(0, R - h)}A${R} ${R} 0 0 1 ${P(R, -h)}Z`,
    band: `M${P(LEN - 2.25, -h)}L${P(LEN - 2.25, h)}`,
    lit: `M${P(1.9, -h + 1)}L${P(LEN - 3.5, -h + 1)}`,
  }
}
const CR = [[4.25, -1], [9.25, 1], [14.25, -1]].map(([y, s]) => cracker(y, s))
const BODIES = CR.map(c => c.body).join('')
const CORD = 'M12 2.75V16.5'
const LOOP = dot(12, 2, 0.85)
const FUSE = 'M12 16.5C12 18.25 14 17.75 14.75 18.75'
const SPARK = 'M15 16.5L15.8 18.2L17.5 19L15.8 19.8L15 21.5L14.2 19.8L12.5 19L14.2 18.2Z'

export default function render() {
  const out = tile(undefined, 0, [lin(3, 0, Y(4), 0, Y(19), [stop(0, 'c1', 0.45), stop(1, 'c1', 0.72)])])
  shadow(out, BODIES + SPARK, CORD + FUSE)
  // the cord and its hanging loop, behind the crackers
  out.push(['path', { d: M(CORD + FUSE), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(LOOP), stroke: col('shadow'), 'stroke-width': 0.8 }])
  // the crackers: rich c1 tubes, a lit upper edge, a gold paper band near the outer end
  for (const c of CR) {
    out.push(['path', { d: M(c.body), fill: col('shine') }])
    out.push(['path', { d: M(c.body), fill: url(3) }])
    out.push(['path', { d: M(c.lit), stroke: col('shine'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, class: 'wm-shine' }])
    out.push(['path', { d: M(c.band), stroke: col('accent'), 'stroke-width': 0.9 }])
    out.push(['path', { d: M(c.body), stroke: col('shadow'), 'stroke-width': 0.95 }])
  }
  // the cord again over the tied ends
  out.push(['path', { d: M('M12 3.5V16.5'), stroke: col('shadow'), 'stroke-width': T.SW }])
  // one spark at the end of the fuse (the S part: it crackles)
  out.push(['path', { d: M(SPARK), fill: col('accent'), stroke: col('shadow'), 'stroke-width': 0.6, class: 'wm-s' }])
  return out
}
