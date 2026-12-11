// forge/hand/bento/chinese-knot.mjs — a lucky knot: a clean latticed diamond on a cord, two ear loops standing clear of its tips and a thick flared tassel, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'chinese-knot'

// glyph, on the 24 grid
const CORD = 'M12 1.5V4.5'
// the knot: a clean diamond with a lattice woven inside
const KNOT = 'M12 4.5L17 9.5L12 14.5L7 9.5Z'
const LATTICE = 'M10.33 6.17L15.33 11.17M8.67 7.83L13.67 12.83M13.67 6.17L8.67 11.17M15.33 7.83L10.33 12.83'
// two ear loops, each standing clear of the diamond tips
const EARS = 'M5 9.5A1.55 2.5 0 1 1 1.9 9.5A1.55 2.5 0 1 1 5 9.5Z' + 'M22.1 9.5A1.55 2.5 0 1 1 19 9.5A1.55 2.5 0 1 1 22.1 9.5Z'
// the tassel: a short cord, a cap and a thick flared skirt with three strands
const NECK = 'M12 14.5V15.75'
const CAP = 'M10.5 15.75H13.5V17.25H10.5Z'
const TASSEL = 'M10.5 17.25H13.5L15.25 21.75H8.75Z'
const STRANDS = 'M11 18.25L10.4 21M13 18.25L13.6 21M12 18.25V21'

export default function render() {
  const out = tile()
  shadow(out, KNOT + EARS + CAP + TASSEL)
  out.push(['path', { d: M(CORD), stroke: col('shadow'), 'stroke-width': T.SW }])
  // ears: rings in the deeper tone
  out.push(['path', { d: M(EARS), fill: col('shine') }])
  out.push(['path', { d: M(EARS), fill: col('c1'), 'fill-opacity': 0.35, stroke: col('shadow'), 'stroke-width': T.SW }])
  // knot: the house duotone mass, a fine lattice, a deep outline
  out.push(['path', { d: M(KNOT), fill: col('shine') }])
  out.push(['path', { d: M(KNOT), fill: col('c1'), 'fill-opacity': 0.72 }])
  out.push(['path', { d: M(LATTICE), stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.5, class: 'wm-shine' }])
  out.push(['path', { d: M(KNOT), stroke: col('shadow'), 'stroke-width': T.SW }])
  // tassel (A part: it swings below the knot)
  out.push(['path', { d: M(NECK), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(TASSEL), fill: col('accent'), class: 'wm-a' }])
  out.push(['path', { d: M(STRANDS), stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.45, class: 'wm-a' }])
  out.push(['path', { d: M(TASSEL), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(CAP), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW * 0.6, class: 'wm-a' }])
  return out
}
