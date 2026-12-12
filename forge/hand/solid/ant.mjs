// forge/hand/solid/ant.mjs — solid ant seen from above: a round head, a small thorax and a big abdomen with clear gaps between them, three chunky bent legs per side and two short antennae.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, solid, dilate } from '../../kernel/bool.mjs'
import { ribbon } from '../../kernel/geom.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const body = unionSets([disc(12, 5.5, 2.25), ell(12, 11, 2, 2.4), ell(12, 18, 3, 3.5)])
  const legs = unionSets(['M10.5 10L8 8.75L7.25 5.75', 'M10.25 11.25L6.5 11.25L4.5 13.5', 'M10.5 12.5L7.75 14.5L7.25 18.5'].flatMap(d => [stroke(d, 1.5), stroke(d.replace(/([ML])(\d+\.?\d*) (\d+\.?\d*)/g, (m, c, x, y) => c + (24 - x) + ' ' + y), 1.5)]))
  const ant = stroke('M11 3.75L9.75 2.25L8 1.75M13 3.75L14.25 2.25L16 1.75', 1.25)
  return [
    ['path', { d: D(unionSets([body, legs])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(ant), class: 'wm-a' }],
  ]
}
