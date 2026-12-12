// forge/hand/solid/tablet-smartphone.mjs — solid tablet and phone: an upright tablet with its screen cut out and a home bar, and a phone standing in front at the bottom right with a clear gap carved around it.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const phone = cut(shape(rr(14, 8.5, 22, 22, 2)), shape(rr(15.75, 10.5, 20.25, 17.75, 0.5)), stroke('M17.25 19.9H18.75', 1.25))
  let tablet = shape(rr(2, 2, 18, 20, 2.25))
  tablet = cut(tablet, shape(rr(4, 4, 16, 15.75, 0.75)), stroke('M8.5 17.9H11.5', 1.25), dilate(shape(rr(14, 8.5, 22, 22, 2)), 1.5))
  return [
    ['path', { d: D(tablet), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(phone), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
