// forge/hand/bento/dental-chair.mjs — a dental chair in profile, facing right: a filled headrest pad, a reclined backrest, a seat and a sloping leg rest as one solid cushion, a pedestal on a foot plate, and an overhead lamp on an arm reaching over the seat (the generated thin line chair could be a crane or a plant stand).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'dental-chair'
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

// glyph, on the 24 grid: cushions are centrelines drawn as outlined bands of width W (grid units)
const CHAIR = 'M7.25 9.25L10 14H15.75L19.5 17.75'
const W_CHAIR = 4
const HEAD = 'M4.6 5.6L4.85 6.05'
const W_HEAD = 4
const BASE = 'M12.75 16.5V20'
const FOOT = 'M8.75 19.25H16.75A0.75 0.75 0 0 1 17.5 20V20.75H8V20A0.75 0.75 0 0 1 8.75 19.25Z'
const ARM = 'M21 2.75H15.75V4.75'
const LAMP = 'M13 7.25A2.75 2.5 0 0 1 18.5 7.25Z'

export default function render() {
  const out = tile(5, 20.75)
  const n2 = v => +v.toFixed(2)
  const outer = w => n2(w * T.S + T.SW), inner = w => n2(w * T.S - T.SW)
  shadow(out, FOOT + LAMP, BASE + ARM)
  shadow(out, '', CHAIR, outer(W_CHAIR))
  shadow(out, '', HEAD, outer(W_HEAD))
  // pedestal and foot plate
  out.push(['path', { d: M(BASE), stroke: col('shadow'), 'stroke-width': 1.6 }])
  out.push(['path', { d: M(FOOT), fill: col('shine') }])
  out.push(['path', { d: M(FOOT), fill: url(2), stroke: col('shadow'), 'stroke-width': T.SW }])
  // a cushion: deep outline band, then the house duotone inside it
  const cushion = (d, w) => {
    out.push(['path', { d: M(d), stroke: col('shadow'), 'stroke-width': outer(w) }])
    out.push(['path', { d: M(d), stroke: col('shine'), 'stroke-width': inner(w) }])
    out.push(['path', { d: M(d), stroke: url(2), 'stroke-width': inner(w) }])
  }
  cushion(CHAIR, W_CHAIR)
  cushion(HEAD, W_HEAD)
  // the overhead lamp (the A part: it sways from the arm): an arm from the right, a dome with a lit lens
  out.push(['path', { d: M(ARM), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(LAMP), fill: col('shine'), class: 'wm-a' }])
  out.push(['path', { d: M(LAMP), fill: col('c1'), 'fill-opacity': 0.6, stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M('M14.5 8.25H17'), stroke: col('accent'), 'stroke-width': 0.8, class: 'wm-a' }])
  return out
}
