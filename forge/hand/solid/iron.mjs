// forge/hand/solid/iron.mjs — solid clothes iron in side view: a body tapering to a pointed tip at the left on a flat soleplate (a stripe knocked out), a distinct closed handle loop above, and two steam wisps rising in front.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let body = unionSets([
    shape('M2 19Q2.75 12.25 10 12.25H19.5Q21.75 12.25 21.75 14.5V19Z'),
    stroke('M10 12.25Q10.25 6.5 14 6.5H18.75Q20.75 6.5 20.75 8.5V12.25', 2.25),
  ])
  body = cut(body, stroke('M3.5 16.25H23', 1))
  const steam = unionSets([stroke('M3.5 7Q2.5 8.25 3.5 9.5Q4.5 10.75 3.5 12', 1.5), stroke('M7 4.5Q6 5.75 7 7Q8 8.25 7 9.5', 1.5)])
  return [
    ['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(steam), class: 'wm-a' }],
  ]
}
