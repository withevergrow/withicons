// forge/hand/bento/laddoo.mjs — one big round laddoo with a beaded rim and grain texture, a pistachio sliver on its crown, sitting on a small plate (the generated three stacked balls read as a snowman or cannonballs).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'laddoo'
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
const PLATE = 'M3.5 17.25H20.5C20 19.6 16.75 21 12 21C7.25 21 4 19.6 3.5 17.25Z'
const RIM = 'M5.75 19C7.5 19.6 9.6 19.85 12 19.85C14.4 19.85 16.5 19.6 18.25 19'
// the ball: a circle of radius 7 around (12, 11.25) with a beaded rim (16 shallow bumps)
function ball() {
  const N = 16, R = 6.1, cx = 12, cy = 11.6, br = 2.2
  const P = a => `${r2(cx + R * Math.cos(a))} ${r2(cy + R * Math.sin(a))}`
  let d = `M${P(0)}`
  for (let i = 1; i <= N; i++) d += `A${br} ${br} 0 0 1 ${P((i * 2 * Math.PI) / N)}`
  return d + 'Z'
}
const BALL = ball()
// grain texture: small beads in the deep shade over the lower right, lights over the upper left
const GRAIN = [[14.75, 12.5], [11.75, 14.75], [9, 12.75], [12.5, 12], [15.75, 10.5], [8.75, 15.25], [15, 15.5]].map(([x, y]) => dot(x, y, 0.6)).join('')
const LIGHT = 'M7.75 11.75C7.75 10.25 8.25 9 9.25 8.25'
const PISTA = 'M9.75 9.75C10.75 8.25 12.75 7.6 14.5 8.1C13.5 9.6 11.5 10.25 9.75 9.75Z'

export default function render() {
  const out = tile(17.25, 21, [lin(3, 0, Y(5.5), 0, Y(17.75), [stop(0, 'c1', 0.5), stop(1, 'c1', 0.85)])])
  shadow(out, PLATE + BALL)
  // the plate: the house duotone mass, a lit rim line
  out.push(['path', { d: M(PLATE), fill: col('shine') }])
  out.push(['path', { d: M(PLATE), fill: url(2) }])
  out.push(['path', { d: M(RIM), stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.5, class: 'wm-shine' }])
  out.push(['path', { d: M(PLATE), stroke: col('shadow'), 'stroke-width': T.SW }])
  // the sweet: a richer c1 ball (the main body), beads, a soft light, the deep outline
  out.push(['path', { d: M(BALL), fill: col('shine') }])
  out.push(['path', { d: M(BALL), fill: url(3) }])
  out.push(['path', { d: M(GRAIN), fill: col('shadow'), 'fill-opacity': 0.45 }])
  out.push(['path', { d: M(LIGHT), stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.6, class: 'wm-shine' }])
  out.push(['path', { d: M(BALL), stroke: col('shadow'), 'stroke-width': T.SW }])
  // a pistachio sliver on the crown
  out.push(['path', { d: M(PISTA), fill: col('c3'), stroke: col('shadow'), 'stroke-width': 0.7 }])
  return out
}
