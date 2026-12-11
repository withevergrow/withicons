// forge/hand/bento/contactless.mjs — a payment card with its chip and the contactless waves printed on it, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'contactless'

// glyph, on the 24 grid: a payment card with its chip and the contactless waves printed on it
const CARD = 'M4.5 5H19.5A2 2 0 0 1 21.5 7V17A2 2 0 0 1 19.5 19H4.5A2 2 0 0 1 2.5 17V7A2 2 0 0 1 4.5 5Z'
const CHIP = 'M5.75 8.5H9.25A0.75 0.75 0 0 1 10 9.25V11.75A0.75 0.75 0 0 1 9.25 12.5H5.75A0.75 0.75 0 0 1 5 11.75V9.25A0.75 0.75 0 0 1 5.75 8.5Z'
const STRIPE = 'M5 15.75H9.5'
const W1 = 'M13 10.5A2 2 0 0 1 13 13.5'
const W2 = 'M15.25 9A4.5 4.5 0 0 1 15.25 15'
const W3 = 'M17.5 7.5A6.5 6.5 0 0 1 17.5 16.5'

export default function render() {
  const out = tile(5, 19)
  shadow(out, CARD)
  out.push(['path', { d: M(CARD), fill: col('shine') }])
  out.push(['path', { d: M(CARD), fill: url(2) }])
  out.push(['path', { d: M('M4.75 6.6H19.25'), stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.45, class: 'wm-shine' }])
  out.push(['path', { d: M(CARD), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(CHIP), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW * 0.6 }])
  out.push(['path', { d: M(STRIPE), stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': T.SW * 0.6 }])
  // the waves: the inner one the card (K), the outer two light up in turn (A)
  out.push(['path', { d: M(W1), stroke: col('shadow'), 'stroke-width': T.SW * 0.85 }])
  out.push(['path', { d: M(W2 + W3), stroke: col('shadow'), 'stroke-width': T.SW * 0.85, class: 'wm-a' }])
  return out
}
