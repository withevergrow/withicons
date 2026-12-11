// forge/hand/bento/alpana.mjs — an alpana motif: a round central rosette ringed in deep with a solid heart, four pointed petals on the axes each with an inner accent drop, and four round dots on the diagonals, all symmetric (the generated loops and dots read as a virus or a blob).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'alpana'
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
const C = 12
const rot = (pts, k) => pts.map(([x, y]) => { const dx = x - C, dy = y - C; return k === 0 ? [x, y] : k === 1 ? [C - dy, C + dx] : k === 2 ? [C - dx, C - dy] : [C + dy, C - dx] })
// a petal pointing up from the rosette, written as points (start, c1, c2, tip, c3, c4), then turned for the other axes
const petal = (base, tip, w) => [[C, base], [C - w, base - 1.25], [C - w * 0.85, tip + 1.75], [C, tip], [C + w * 0.85, tip + 1.75], [C + w, base - 1.25]]
const pth = p => { const f = ([x, y]) => `${r2(x)} ${r2(y)}`; return `M${f(p[0])}C${f(p[1])} ${f(p[2])} ${f(p[3])}C${f(p[4])} ${f(p[5])} ${f(p[0])}Z` }
const PETALS = [0, 1, 2, 3].map(k => pth(rot(petal(9, 2, 3.9), k))).join('')
const DROPS = [0, 1, 2, 3].map(k => pth(rot(petal(7, 4.5, 0.8), k))).join('')
const ROSE = dot(C, C, 2.6)
const HEART = dot(C, C, 1)
const DOTS = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sy]) => dot(C + sx * 5.9, C + sy * 5.9, 1.2)).join('')

export default function render() {
  const out = tile(2.25, 21.75)
  shadow(out, PETALS + ROSE + DOTS)
  // the petals: the house duotone mass, an accent drop inside each, the deep outline
  out.push(['path', { d: M(PETALS), fill: col('shine') }])
  out.push(['path', { d: M(PETALS), fill: url(2) }])
  out.push(['path', { d: M(DROPS), fill: col('accent'), 'fill-opacity': 0.85 }])
  out.push(['path', { d: M(PETALS), stroke: col('shadow'), 'stroke-width': 0.95 }])
  // the rosette: a deeper lobed disc with a solid heart
  out.push(['path', { d: M(ROSE), fill: col('shine') }])
  out.push(['path', { d: M(ROSE), fill: col('c1'), 'fill-opacity': 0.3, stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(HEART), fill: col('shadow') }])
  // the dots (the A part: they twinkle)
  out.push(['path', { d: M(DOTS), fill: col('shine'), class: 'wm-a' }])
  out.push(['path', { d: M(DOTS), fill: col('c1'), 'fill-opacity': 0.6, stroke: col('shadow'), 'stroke-width': 0.8, class: 'wm-a' }])
  return out
}
