// forge/hand/solid/vacuum.mjs — solid canister vacuum: a chunky domed body on two wheels, a hose arcing from its top to a pole that runs down to a wide floor nozzle.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const wheels = unionSets([disc(4.75, 20, 1.75), disc(10.75, 20, 1.75)])
  let body = shape('M2 18V16Q2 10 8 10Q14 10 14 16V18Q14 19 13 19H3Q2 19 2 18Z')
  body = cut(body, dilate(wheels, 1), stroke('M1 15.25H15', 1))
  const pole = unionSets([stroke('M16.5 4L19 19.5', 2), shape(rr(15.5, 19.25, 22.75, 21.75, 1.1)), stroke('M15 4H17.5', 2.5)])
  const hose = stroke('M9 10Q9.75 3.25 15.5 4.5', 1.75)
  return [
    ['path', { d: D(unionSets([body, wheels, pole])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(cut(hose, dilate(body, 0.01))), class: 'wm-a' }],
  ]
}
