// forge/hand/bento/wheat.mjs — a single wheat stalk: four pairs of slim grains that shrink toward a lone tip grain, each pair clear of the next, on a deep stalk (the previous plump outlined kernels tangled and read heavy at 24px).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'wheat'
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

// a grain: a slim solid seed from the stalk point (12 + side * GAP, y), leaning up and out at ANG, len long, w wide
const GAP = 0.55, ANG = 52 * Math.PI / 180
function grain(y, side, len, w) {
  const ux = side * Math.sin(ANG), uy = -Math.cos(ANG)          // along the grain (ANG from vertical)
  const px = -uy * side, py = ux * side
  const P = (u, v) => `${r2(12 + side * GAP + u * ux + v * px)} ${r2(y + u * uy + v * py)}`
  const h = w / 2 / 0.75
  return `M${P(0, 0)}C${P(len * 0.08, h)} ${P(len * 0.9, h)} ${P(len, 0)}C${P(len * 0.9, -h)} ${P(len * 0.08, -h)} ${P(0, 0)}Z`
}
// rows from the top: [y, length, width], tapering toward the tip
const ROWS = [[7.25, 4.75, 2.2], [11, 5.5, 2.35], [14.75, 6, 2.45], [18.5, 6.25, 2.5]]
const TIP = 'M12 6.75C10.75 5.6 10.8 3.25 12 2C13.2 3.25 13.25 5.6 12 6.75Z'
const GRAINS = ROWS.map(([y, l, w]) => grain(y, -1, l, w) + grain(y, 1, l, w)).join('') + TIP
const STALK = 'M12 22V6.5'

export default function render() {
  const out = tile(undefined, 0, [lin(3, 0, Y(2.5), 0, Y(18), [stop(0, 'c1', 0.45), stop(1, 'c1', 0.7)])])
  shadow(out, GRAINS, STALK)
  // the stalk, behind the grains
  out.push(['path', { d: M(STALK), stroke: col('shadow'), 'stroke-width': T.SW }])
  // the grains: the house duotone mass under a fine deep outline
  out.push(['path', { d: M(GRAINS), fill: col('shine') }])
  out.push(['path', { d: M(GRAINS), fill: url(3) }])
  out.push(['path', { d: M(GRAINS), stroke: col('shadow'), 'stroke-width': 0.75 }])
  return out
}
