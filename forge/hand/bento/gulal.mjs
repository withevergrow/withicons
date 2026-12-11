// forge/hand/bento/gulal.mjs — a wide bowl heaped with a smooth cone of colour powder, three puffs floating above, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'gulal'

// glyph, on the 24 grid: a wide bowl heaped with a smooth cone of colour powder, three puffs floating above
const BOWL = 'M2.5 14H21.5C21.5 18.25 17.5 21.25 12 21.25C6.5 21.25 2.5 18.25 2.5 14Z'
const MOUND = 'M3.75 14C6.5 13.25 8.75 6.75 12 6.75C15.25 6.75 17.5 13.25 20.25 14Z'
const LIT = 'M9.5 10.25C10.1 9 10.9 8.25 11.75 8.1'
const BAND = 'M4.25 16.25H19.75'
const PUFFS = dot(6.5, 7, 1.25) + dot(17.75, 5.75, 1.5) + dot(12, 2.75, 1)

export default function render() {
  const out = tile(14, 21.25)
  shadow(out, BOWL + MOUND + PUFFS)
  // bowl: the house duotone mass
  out.push(['path', { d: M(BOWL), fill: col('shine') }])
  out.push(['path', { d: M(BOWL), fill: url(2) }])
  out.push(['path', { d: M(BAND), stroke: col('shine'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, class: 'wm-shine' }])
  out.push(['path', { d: M(BOWL), stroke: col('shadow'), 'stroke-width': T.SW }])
  // the powder heap (A part: it pulses)
  out.push(['path', { d: M(MOUND), fill: col('accent'), class: 'wm-a' }])
  out.push(['path', { d: M(LIT), stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.55, class: 'wm-shine' }])
  out.push(['path', { d: M(MOUND), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  // puffs of powder (S part: they rise)
  out.push(['path', { d: M(PUFFS), fill: col('accent'), 'fill-opacity': 0.75, stroke: col('shadow'), 'stroke-width': T.SW * 0.6, class: 'wm-s' }])
  return out
}
