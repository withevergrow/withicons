// forge/hand/solid/dental-chair.mjs — solid dental chair side view: a headrest pad above a thick reclined backrest-seat-legrest cushion on a pedestal column and base plate, with an overhead lamp hanging from a post that rises off the base behind the legrest.
import { parsePath, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const seat = stroke('M4.5 9.5L8.5 13.75H14.5L17.25 17', 3.5)
  const head = stroke('M2.75 5L3.5 6', 3)
  const post = unionSets([shape(rr(9.75, 14, 12.25, 20, 0.25)), shape(rr(6, 19.75, 22.75, 22, 1.1)), stroke('M21.75 20.5V3.25H17.5', 1.75)])
  let body = cut(unionSets([seat, post]), dilate(head, 1))
  const lamp = unionSets([shape('M13.25 8Q13.25 4.5 16.25 4.5Q19.25 4.5 19.25 8Z'), stroke('M16.25 3.25V5', 1.5)])
  return [
    ['path', { d: D(unionSets([body, head])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(lamp), class: 'wm-a' }],
  ]
}
