// forge/hand/bento/candy-corn.mjs — a rounded cone split by fill into three colour bands (tip, middle, base), on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'candy-corn'

// glyph, on the 24 grid: a rounded cone split by fill into three colour bands (tip, middle, base)
const CORN = 'M12 2.75C13.2 2.75 13.9 3.6 14.5 4.9L19.9 17C20.7 18.9 19.6 20.75 17.5 20.75H6.5C4.4 20.75 3.3 18.9 4.1 17L9.5 4.9C10.1 3.6 10.8 2.75 12 2.75Z'
const TIP = 'M7.67 9L9.5 4.9C10.1 3.6 10.8 2.75 12 2.75C13.2 2.75 13.9 3.6 14.5 4.9L16.33 9C14 10 10 10 7.67 9Z'
const MID = 'M7.67 9C10 10 14 10 16.33 9L18.78 14.5C15.5 15.85 8.5 15.85 5.22 14.5Z'
const BASE = 'M5.22 14.5C8.5 15.85 15.5 15.85 18.78 14.5L19.9 17C20.7 18.9 19.6 20.75 17.5 20.75H6.5C4.4 20.75 3.3 18.9 4.1 17Z'
const LIT = 'M8.75 8.25L7 12.25'

export default function render() {
  const out = tile()
  shadow(out, CORN)
  out.push(['path', { d: M(CORN), fill: col('shine') }])
  out.push(['path', { d: M(TIP), fill: col('tint') }])
  out.push(['path', { d: M(MID), fill: col('accent'), 'fill-opacity': 0.9 }])
  out.push(['path', { d: M(BASE), fill: col('c1') }])
  out.push(['path', { d: M(LIT), stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.55, class: 'wm-shine' }])
  out.push(['path', { d: M(CORN), stroke: col('shadow'), 'stroke-width': T.SW }])
  return out
}
