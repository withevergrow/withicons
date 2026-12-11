// forge/hand/bento/lunar-drum.mjs — a wide barrel drum seen a little from above: a pale drumhead, a rich barrel with a lid ring, a foot ring and a row of studs, and two crossed sticks resting on the head (the generated drum was small with a detached stick).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'lunar-drum'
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
const HEAD = 'M3.75 11A8.25 3.25 0 1 1 20.25 11A8.25 3.25 0 1 1 3.75 11Z'
const BODY = 'M3.75 11C2.85 13.75 2.85 16.5 4.25 19A7.75 2.75 0 0 0 19.75 19C21.15 16.5 21.15 13.75 20.25 11Z'
const RINGS = 'M3.25 13.25A8.75 3.25 0 0 0 20.75 13.25M3.65 17.6A8.35 2.9 0 0 0 20.35 17.6'
const STUDS = [5.5, 8.75, 12, 15.25, 18.5].map(x => {
  const k = (x - 12) / 8.75
  return dot(x, 13.25 + 3.25 * Math.sqrt(1 - k * k) + 1.1, 0.65)
}).join('')
// sticks: lower ends resting on the head, crossing above it, round knobs at the top
const STICK_L = 'M15 9.75L8.75 3.75'
const STICK_R = 'M9 9.75L15.25 3.75'
const KNOBS = dot(8.5, 3.5, 1.05) + dot(15.5, 3.5, 1.05)

export default function render() {
  const out = tile(undefined, 0, [lin(3, 0, Y(11), 0, Y(21.5), [stop(0, 'c1', 0.4), stop(1, 'c1', 0.68)])])
  shadow(out, BODY + HEAD + KNOBS, STICK_L + STICK_R, 1.8)
  // the barrel: the drum's main colour, richer than the house mass
  out.push(['path', { d: M(BODY), fill: col('shine') }])
  out.push(['path', { d: M(BODY), fill: url(3) }])
  out.push(['path', { d: M(RINGS), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(STUDS), fill: col('accent'), stroke: col('shadow'), 'stroke-width': 0.5 }])
  out.push(['path', { d: M(BODY), stroke: col('shadow'), 'stroke-width': T.SW }])
  // the drumhead: pale skin
  out.push(['path', { d: M(HEAD), fill: col('shine') }])
  out.push(['path', { d: M(HEAD), fill: col('c1'), 'fill-opacity': 0.18 }])
  out.push(['path', { d: M(HEAD), stroke: col('shadow'), 'stroke-width': T.SW }])
  // the sticks (the A part: they beat), each a deep band with a light core, the right one over the left
  for (const s of [STICK_L, STICK_R]) {
    out.push(['path', { d: M(s), stroke: col('shadow'), 'stroke-width': 1.8, class: 'wm-a' }])
    out.push(['path', { d: M(s), stroke: col('accent'), 'stroke-width': 0.4, class: 'wm-a' }])
  }
  out.push(['path', { d: M(KNOBS), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  return out
}
