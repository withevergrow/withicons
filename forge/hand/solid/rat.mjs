// forge/hand/solid/rat.mjs — solid side-view rat facing right: arched back, pointed snout with an eye cut out, a round ear set off by a groove, two small feet, and a long tail leaving the rump and curling under the body with a clear gap.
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
  const BODY = 'M3.5 15.5C3.5 11.25 7 8.5 11.5 8.5C14.75 8.5 17.25 10.25 18.75 12.25L21.6 14.6C22.1 15 21.9 15.75 21.25 15.8L18 16.25C17 16.9 15.75 17.25 14.5 17.25H5.25C4.25 17.25 3.5 16.5 3.5 15.5Z'
  let body = unionSets([shape(BODY), shape(rr(7, 16, 9.25, 18.75, 1)), shape(rr(13.25, 16, 15.5, 18.75, 1))])
  body = cut(body, disc(14.75, 9.5, 3.15), disc(18.25, 13.25, 0.8))
  body = unionSets([body, disc(14.75, 9.5, 2.4)])
  const tail = stroke('M4.75 15.25C2.5 15.5 1.75 17.75 2.75 19.5C3.75 21.25 6.5 21.25 9 21.25H14.5', 1.5)
  return [
    ['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(tail), class: 'wm-a' }],
  ]
}
