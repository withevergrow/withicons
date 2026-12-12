// forge/hand/solid/drill.mjs — solid cordless drill side view: a motor housing with vent slots, a tapered chuck and a pointed bit to the right, a pistol grip with a trigger, and a battery pack base.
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
  let body = unionSets([
    shape(rr(2.5, 4, 14.75, 11, 2.5)),
    shape('M6 10L11.75 10L10.5 17.5L6.5 17.5Z'),
    shape(rr(11, 12, 13.25, 13.75, 0.75)),
    shape(rr(3.5, 17.25, 13, 21.75, 1.25)),
  ])
  body = cut(body, shape(rr(4.75, 5.75, 9, 6.75, 0.5)), shape(rr(4.75, 8.25, 9, 9.25, 0.5)), shape('M3 16.5H13.5V17.25H3Z'))
  const bit = unionSets([shape('M15.75 4.75Q15.75 4.5 16 4.6L18.75 5.75V9.25L16 10.4Q15.75 10.5 15.75 10.25Z'), shape('M18.5 6.6H21L22.6 7.5L21 8.4H18.5Z')])
  return [
    ['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(bit), class: 'wm-a' }],
  ]
}
