// forge/hand/bento/gift-stack.mjs — two gifts stacked: a wide box with its lid, a smaller box on top with its own lid and a bow, one ribbon running down both, in the same stroke, lid and bow recipe as the bento gift and inside the 20u keyline (the previous three-box pile was heavier and overfilled the tile).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'gift-stack'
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

// glyph, on the 24 grid: lids are rounded bars a little wider than their boxes (as gift)
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const box = (x0, y0, x1, y1, r) => `M${x0} ${y0}H${x1}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}Z`
const LID_B = rr(3, 13, 21, 15.5, 1.25), BOX_B = box(4.25, 15.5, 19.75, 21, 1.75)
const LID_T = rr(6, 6.75, 18, 9, 1.1), BOX_T = box(7.25, 9, 16.75, 13, 0.01)
const MASS = LID_B + BOX_B + LID_T + BOX_T
const BOX_LINES = LID_B + 'M4.25 15.5V19.25A1.75 1.75 0 0 0 6 21H18A1.75 1.75 0 0 0 19.75 19.25V15.5' + LID_T + 'M7.25 9V13M16.75 9V13'
const BOW = 'M12 6.75C11.5 4.5 10.25 3 8.75 3A1.9 1.9 0 0 0 8.75 6.75ZM12 6.75C12.5 4.5 13.75 3 15.25 3A1.9 1.9 0 0 1 15.25 6.75Z'
const RIBBON = 'M12 6.75V21'
const BOW_LIGHT = 'M11 5.75C10.6 4.75 9.85 4 8.9 4A0.9 0.9 0 0 0 8.9 5.75ZM13 5.75C13.4 4.75 14.15 4 15.1 4A0.9 0.9 0 0 1 15.1 5.75Z'

export default function render() {
  const out = tile(6.75, 21)
  shadow(out, MASS + BOW)
  // the boxes: the house duotone mass, then the deep outline
  out.push(['path', { d: M(MASS), fill: col('shine') }])
  out.push(['path', { d: M(MASS), fill: url(2) }])
  out.push(['path', { d: M(BOX_LINES), stroke: col('shadow'), 'stroke-width': T.SW }])
  // bow and ribbon (the A part: it pops), as the gift: A mass, deep line with a c1 overlay
  out.push(['path', { d: M(BOW), fill: col('shine'), class: 'wm-a' }])
  out.push(['path', { d: M(BOW), fill: col('c1'), 'fill-opacity': 0.42, class: 'wm-a' }])
  out.push(['path', { d: M(BOW_LIGHT), fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-a' }])
  out.push(['path', { d: M(RIBBON + BOW), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(RIBBON + BOW), stroke: col('c1'), 'stroke-opacity': 0.72, 'stroke-width': T.SW, class: 'wm-a' }])
  return out
}
