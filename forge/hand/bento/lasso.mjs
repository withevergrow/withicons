// forge/hand/bento/lasso.mjs — a rope lasso, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'lasso'

// glyph, on the 24 grid: a rope lasso. A wide noose loop, the small honda eye it runs through, and the rope's tail
// hanging down in an S with a frayed end. The rope is a tube (deep edge, light core) with twist hatches along it.
const LOOP = 'M12.5 13C7.5 13.25 3 11.25 3 7.75C3 4.5 7 2.5 12 2.5C17 2.5 21 4.5 21 7.75C21 10.75 17.5 12.75 13.75 13'
const TAIL = 'M13 13.25C13.75 15.5 17.25 15.5 17.25 18C17.25 19.75 15.75 20.75 14 21'
const FRAY = 'M14 21L12.75 20.5M14 21L13 21.75'
const HONDA = dot(13, 13.1, 1.25)

export default function render() {
  const out = tile()
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    out.push(['path', { d: M(LOOP + TAIL, dy), stroke: col('shadow'), 'stroke-width': 2.1 + w, opacity: op, class: 'wm-shadow' }])
  }
  const ROPE = LOOP + TAIL
  out.push(['path', { d: M(FRAY), stroke: col('shadow'), 'stroke-width': T.SW * 0.6 }])
  // the rope: a deep edge, a c1 core, light twist hatches
  out.push(['path', { d: M(ROPE), stroke: col('shadow'), 'stroke-width': 2.3 }])
  out.push(['path', { d: M(ROPE), stroke: col('shine'), 'stroke-width': 1.2 }])
  out.push(['path', { d: M(ROPE), stroke: col('c1'), 'stroke-opacity': 0.55, 'stroke-width': 1.2 }])
  out.push(['path', { d: M(ROPE), stroke: col('shadow'), 'stroke-opacity': 0.55, 'stroke-width': 1.2, 'stroke-dasharray': '0.3 0.75', 'stroke-linecap': 'butt' }])
  // the honda eye the noose runs through
  out.push(['path', { d: M(HONDA), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW * 0.8, class: 'wm-a' }])
  return out
}
