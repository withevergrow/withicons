// forge/hand/solid/tractor.mjs — solid tractor facing right: a tall cab with a big window over a large rear wheel, a clean hood with an exhaust stack, a small front wheel, both wheels set off from the body by clear gaps.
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
  let body = unionSets([shape(rr(3.5, 2.5, 11.5, 12, 1.25)), shape(rr(10, 8.25, 21.5, 14.25, 1.25)), stroke('M17.5 8.5V4.75', 1.75)])
  body = cut(body, disc(7.5, 16, 6.5), disc(18.5, 18.25, 4.25), shape(rr(5.5, 4.5, 9.75, 8.25, 0.75)))
  const wheels = cut(unionSets([disc(7.5, 16, 5.25), disc(18.5, 18.25, 3)]), disc(7.5, 16, 1.75), disc(18.5, 18.25, 1))
  return [['path', { d: D(unionSets([body, wheels])), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
