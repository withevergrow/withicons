// forge/hand/solid/cable-car.mjs — solid cable car: a thick sloping cable with a grip housing, a hanger arm down to a roomy cabin with two window cutouts and a skirt line.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const cable = stroke('M1.5 7.25L22.5 2.75', 1.75)
  const grip = unionSets([shape(rr(9.5, 3, 14.5, 6.75, 1.25)), stroke('M12 6V9.5', 1.75)])
  let cabin = shape('M6.5 9.25H17.5Q19.5 9.25 19.75 11.25L20.25 19.5Q20.25 21.75 18 21.75H6Q3.75 21.75 3.75 19.5L4.25 11.25Q4.5 9.25 6.5 9.25Z')
  cabin = cut(cabin, shape(rr(6, 11.25, 11.25, 15.25, 1)), shape(rr(12.75, 11.25, 18, 15.25, 1)), shape('M3 17.25H21V18.25H3Z'))
  return [
    ['path', { d: D(unionSets([cabin, grip])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(cut(cable, grip)), class: 'wm-a' }],
  ]
}
