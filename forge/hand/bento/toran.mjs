// forge/hand/bento/toran.mjs — a door toran: a wide rod with round finials, a strand of marigold beads under it and four broad filled mango leaves hanging in a scalloped fringe, longest in the middle (the generated bar with three thin leaves read as a hanger or curtain).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'toran'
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

// glyph, on the 24 grid
const ROD = 'M3 4.25H21'
const FINIALS = dot(2.5, 4.25, 1.3) + dot(21.5, 4.25, 1.3)
const LX = [4.5, 9.5, 14.5, 19.5], TIPS = [15, 17.75, 17.75, 15]
const leaf = (x, tip) => `M${x} 5.5C${x + 3.4} 7 ${x + 3.3} ${r2(tip - 4.5)} ${x} ${tip}C${x - 3.3} ${r2(tip - 4.5)} ${x - 3.4} 7 ${x} 5.5Z`
// outer leaves first, so the middle pair overlaps them
const LEAVES = [0, 3, 1, 2].map(i => leaf(LX[i], TIPS[i])).join('')
const BEADS = [7, 12, 17].map(x => dot(x, 6.25, 1.4)).join('')

export default function render() {
  const out = tile(undefined, 0, [lin(3, 0, Y(5), 0, Y(18.75), [stop(0, 'c2', 0.55), stop(1, 'c2', 0.85)])])
  shadow(out, LEAVES + BEADS + FINIALS, ROD, 2.2)
  // the leaves (the A part: they sway), a rich leaf green from c2 with a light vein
  for (const i of [0, 3, 1, 2]) {
    const d = M(leaf(LX[i], TIPS[i]))
    out.push(['path', { d, fill: col('shine'), class: 'wm-a' }])
    out.push(['path', { d, fill: url(3), class: 'wm-a' }])
    out.push(['path', { d: M(`M${LX[i]} 8.25V${r2(TIPS[i] - 2.75)}`), stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.5, class: 'wm-a' }])
    out.push(['path', { d, stroke: col('shadow'), 'stroke-width': 0.9, class: 'wm-a' }])
  }
  // the rod: a deep band with a light core, round finials
  out.push(['path', { d: M(ROD), stroke: col('shadow'), 'stroke-width': 2.2 }])
  out.push(['path', { d: M(ROD), stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.5 }])
  out.push(['path', { d: M(FINIALS), fill: col('c1'), stroke: col('shadow'), 'stroke-width': 0.9 }])
  // marigold beads strung under the rod
  out.push(['path', { d: M(BEADS), fill: col('c3'), stroke: col('shadow'), 'stroke-width': 0.8 }])
  return out
}
