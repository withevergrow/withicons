// forge/hand/solid/pinata.mjs — solid donkey pinata facing right: a chunky body crossed by frilled stripe grooves, a raised neck and snouted head with two tall ears, four fat legs and a small tail.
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
  let body = unionSets([
    shape(rr(3, 9, 16.5, 15.5, 1.5)),
    shape(rr(13, 5.5, 17, 11, 1.25)),
    shape(rr(13.5, 4, 21.25, 8.75, 1.75)),
    shape(rr(14.25, 0.75, 16, 5, 0.85)), shape(rr(16.75, 0.75, 18.5, 5, 0.85)),
    shape(rr(3.5, 14, 8, 21, 1)), shape(rr(12, 14, 16.5, 21, 1)),
  ])
  body = cut(body, stroke('M4.5 11.25H14.75', 0.9), stroke('M4.5 13.5H15', 0.9), disc(18.5, 6, 0.75),
    stroke('M5.75 16.5V22', 0.8), stroke('M14.25 16.5V22', 0.8))
  const tail = stroke('M3.25 10.5C2 11 1.5 12.25 1.75 13.75', 1.5)
  return [
    ['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(tail), class: 'wm-a' }],
  ]
}
