// forge/hand/bento/pandal.mjs — a festival canopy, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'pandal'

// glyph, on the 24 grid: a festival canopy. A pitched roof with a finial, a row of bunting scallops under the eave,
// two posts with a curtain drape tied back to each, a lamp hanging in the middle and the ground line.
const ROOF = 'M2.5 9.5L11.25 3.6C11.7 3.3 12.3 3.3 12.75 3.6L21.5 9.5Z'
const FINIAL = dot(12, 2.25, 0.85)
const SCALLOPS = 'M3.5 9.5A2.13 2.13 0 0 0 7.75 9.5A2.13 2.13 0 0 0 12 9.5A2.13 2.13 0 0 0 16.25 9.5A2.13 2.13 0 0 0 20.5 9.5Z'
const POSTS = 'M4.25 11H5.75V21H4.25Z' + 'M18.25 11H19.75V21H18.25Z'
const DRAPES = 'M5.75 12.75H9.25C9 15 7.6 16.6 5.75 17.1Z' + 'M18.25 12.75H14.75C15 15 16.4 16.6 18.25 17.1Z'
const CORD = 'M12 11.6V14'
const LAMP = 'M10.75 14H13.25L13 16.25C12.9 17 11.1 17 11 16.25Z'
const GROUND = 'M2.5 21.25H21.5'

export default function render() {
  const out = tile(3.4, 11)
  shadow(out, ROOF + SCALLOPS + POSTS + DRAPES + LAMP)
  out.push(['path', { d: M(GROUND), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(POSTS), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW * 0.5 }])
  // roof: the house duotone mass
  out.push(['path', { d: M(ROOF), fill: col('shine') }])
  out.push(['path', { d: M(ROOF), fill: url(2) }])
  out.push(['path', { d: M('M5.5 8.25L11.25 4.4'), stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.5, class: 'wm-shine' }])
  out.push(['path', { d: M(ROOF), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(FINIAL), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW * 0.6 }])
  // the bunting scallops under the eave, in the accent
  out.push(['path', { d: M(SCALLOPS), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW * 0.7 }])
  // drapes and lamp (A part: they sway)
  out.push(['path', { d: M(DRAPES), fill: col('shine'), class: 'wm-a' }])
  out.push(['path', { d: M(DRAPES), fill: col('c1'), 'fill-opacity': 0.45, stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(CORD), stroke: col('shadow'), 'stroke-width': T.SW * 0.6, class: 'wm-a' }])
  out.push(['path', { d: M(LAMP), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW * 0.8, class: 'wm-a' }])
  return out
}
