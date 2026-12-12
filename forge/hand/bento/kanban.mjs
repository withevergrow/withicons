// forge/hand/bento/kanban.mjs — a kanban board: a rounded board split into three pale column lanes holding two, three and one rounded cards, the cards in a strong c1 with one accent card, so it reads as a board of columns and not a window or locker (the generated glyph was one box with three bars).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'kanban'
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
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const BOARD = rr(2.5, 3, 21.5, 21, 3)
const LX = [4.4, 9.85, 15.3], LW = 4.3
const LANES = LX.map(x => rr(x, 5, r2(x + LW), 19, 1.1)).join('')
const card = (c, r) => rr(r2(LX[c] + 0.35), r2(5.35 + r * 4.1), r2(LX[c] + LW - 0.35), r2(5.35 + r * 4.1 + 3.3), 0.8)
const CARDS = [card(0, 0), card(0, 1), card(1, 0), card(1, 2), card(2, 0)].join('')
const ACCENT = card(1, 1)

export default function render() {
  const out = tile(3, 21)
  shadow(out, BOARD)
  // the board: the house duotone mass under a deep outline, the lanes a step deeper
  out.push(['path', { d: M(BOARD), fill: col('shine') }])
  out.push(['path', { d: M(BOARD), fill: url(2), 'fill-opacity': 0.45 }])
  out.push(['path', { d: M(LANES), fill: col('c1'), 'fill-opacity': 0.2 }])
  out.push(['path', { d: M(BOARD), stroke: col('shadow'), 'stroke-width': T.SW }])
  // the cards (the A part: they settle): strong c1 over the deep shade, one accent card mid-column
  out.push(['path', { d: M(CARDS), fill: col('shadow'), class: 'wm-a' }])
  out.push(['path', { d: M(CARDS), fill: col('c1'), 'fill-opacity': 0.85, class: 'wm-a' }])
  out.push(['path', { d: M(ACCENT), fill: col('ink'), class: 'wm-a' }])
  out.push(['path', { d: M(ACCENT), fill: col('accent'), 'fill-opacity': 0.9, class: 'wm-a' }])
  return out
}
