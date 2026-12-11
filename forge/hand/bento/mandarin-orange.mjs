// forge/hand/bento/mandarin-orange.mjs — a round, slightly squat mandarin with a dimple at the top, a short stem and one leaf, a few peel pores, a segment line curving round the lower body and a bright highlight on the upper left, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'mandarin-orange'

// glyph, on the 24 grid: a round, slightly squat mandarin with a dimple at the top, a short stem and one leaf,
// a few peel pores, a segment line curving round the lower body and a bright highlight on the upper left.
const FRUIT = 'M20.75 14A8.75 7.75 0 1 1 3.25 14A8.75 7.75 0 1 1 20.75 14Z'
const DIMPLE = 'M10.75 7.1C11.5 7.6 12.5 7.6 13.25 7.1'
const SEG = 'M7 17.75C9.5 19.5 14.5 19.5 17 17.75'
const PORES = dot(15.5, 11.5, 0.4) + dot(17.25, 14.25, 0.4) + dot(14.25, 14.75, 0.4)
const LIT = 'M6.25 12.5C6.75 10.75 8 9.5 9.5 9'
const STEM = 'M12 7.25L11.75 4.75'
const LEAF = 'M12 5C13.25 2.75 16.75 1.75 20 2.75C19 5.5 15.25 6.5 12 5Z'
const VEIN = 'M13.25 4.75C15 4 16.75 3.5 18.5 3.25'

export default function render() {
  const out = tile()
  shadow(out, FRUIT + LEAF)
  // the fruit: house duotone mass, a touch richer
  out.push(['path', { d: M(FRUIT), fill: col('shine') }])
  out.push(['path', { d: M(FRUIT), fill: col('c1'), 'fill-opacity': 0.7 }])
  out.push(['path', { d: M(SEG), stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.55 }])
  out.push(['path', { d: M(PORES), fill: col('shadow'), 'fill-opacity': 0.4 }])
  out.push(['path', { d: M(LIT), stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.8, class: 'wm-shine' }])
  out.push(['path', { d: M(FRUIT), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(DIMPLE), stroke: col('shadow'), 'stroke-width': T.SW * 0.7 }])
  // stem and leaf (A part: they sway)
  out.push(['path', { d: M(STEM), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(LEAF), fill: col('shine'), class: 'wm-a' }])
  out.push(['path', { d: M(LEAF), fill: col('c2'), 'fill-opacity': 0.85, class: 'wm-a' }])
  out.push(['path', { d: M(VEIN), stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.4, class: 'wm-a' }])
  out.push(['path', { d: M(LEAF), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  return out
}
