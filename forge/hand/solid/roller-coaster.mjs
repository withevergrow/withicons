// forge/hand/solid/roller-coaster.mjs — solid roller coaster: one thick continuous track climbing a tall hill, dipping and rising again, carried by upright supports on a ground bar, with a small car on the crest.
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
  const track = stroke('M2.25 18.5C4.75 18.5 5.25 8.25 8.75 8.25C12.25 8.25 12 15 15 15C17.75 15 18.5 10.75 21.75 10.75', 2)
  const legs = unionSets([
    stroke('M4.75 16V21', 1.5), stroke('M8.75 10V21', 1.5), stroke('M15 16.5V21', 1.5), stroke('M19.25 12.5V21', 1.5),
    stroke('M2.25 21.25H21.75', 1.5),
  ])
  const car = unionSets([shape('M6.75 3.25H10.75C11.3 3.25 11.75 3.7 11.75 4.25V6.5H5.75V4.25C5.75 3.7 6.2 3.25 6.75 3.25Z'), disc(7.25, 6.75, 0.85), disc(10.25, 6.75, 0.85)])
  return [
    ['path', { d: D(unionSets([track, legs])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(car), class: 'wm-s' }],
  ]
}
