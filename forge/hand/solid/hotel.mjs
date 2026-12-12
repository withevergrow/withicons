// forge/hand/solid/hotel.mjs — solid hotel: a tall block building with a big H sign knocked out up top, a row of windows and a framed front door, on the family's flared base.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let body = unionSets([shape(rr(4.75, 2, 19.25, 21, 2)), shape(rr(2.5, 20, 21.5, 22, 1))])
  body = cut(body,
    shape(rr(8.75, 4.25, 10.5, 10.75, 0.5)), shape(rr(13.5, 4.25, 15.25, 10.75, 0.5)), shape('M10 6.75H14V8.25H10Z'),
    shape(rr(7, 12.75, 9, 14.75, 0.4)), shape(rr(11, 12.75, 13, 14.75, 0.4)), shape(rr(15, 12.75, 17, 14.75, 0.4)),
    shape('M9 22.5V17.75Q9 16.75 10 16.75H14Q15 16.75 15 17.75V22.5Z'))
  return [
    ['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: 'M10.25 22V18.75Q10.25 18 11 18H13Q13.75 18 13.75 18.75V22Z', class: 'wm-a' }],
  ]
}
