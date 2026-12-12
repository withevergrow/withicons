// forge/hand/bento/sparkler.mjs — a sparkler held up at a diagonal: a thick grip, a slim wire rod and, at its tip, a clear eight-ray starburst (long and short rays) around a hot core, with three spark dots (the generated scatter of marks fell apart at 24px).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'sparkler'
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

const CX = 15, CY = 9   // the burst centre (the motion origin)
const ray = (a, r0, r1) => {
  const c = Math.cos(a), s = Math.sin(a)
  return `M${r2(CX + r0 * c)} ${r2(CY + r0 * s)}L${r2(CX + r1 * c)} ${r2(CY + r1 * s)}`
}
// eight rays, turned 22.5 degrees off the axes so none runs back down the rod; long and short alternate
const RAYS = Array.from({ length: 8 }, (_, i) => ray(((i * 45 + 22.5) * Math.PI) / 180, 2.6, i % 2 ? 4.6 : 6.25)).join('')
const CORE = dot(CX, CY, 1.55)
const SPARKS = dot(21, 6.25, 0.75) + dot(9.25, 3.5, 0.7) + dot(20.25, 15, 0.7)
const ROD = 'M7 17L13.6 10.4'
const GRIP = 'M3.75 20.25L7 17'

export default function render() {
  const out = tile(undefined, 0)
  shadow(out, CORE + SPARKS, RAYS + ROD)
  shadow(out, '', GRIP, 2.6)
  // the rod: a deep wire; the grip: a thick deep band with a c1 core
  out.push(['path', { d: M(ROD), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(GRIP), stroke: col('shadow'), 'stroke-width': 2.6 }])
  out.push(['path', { d: M(GRIP), stroke: col('c1'), 'stroke-width': 0.8 }])
  // the burst (the A part: it flickers): rays as the accent over the deep shade, a hot core
  out.push(['path', { d: M(RAYS), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(RAYS), stroke: col('accent'), 'stroke-opacity': 0.8, 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(CORE), fill: col('accent'), stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }])
  out.push(['path', { d: M(dot(CX - 0.45, CY - 0.45, 0.45)), fill: col('shine'), class: 'wm-a' }])
  // flying sparks (the S part: they twinkle)
  out.push(['path', { d: M(SPARKS), fill: col('accent'), stroke: col('shadow'), 'stroke-width': 0.6, class: 'wm-s' }])
  return out
}
