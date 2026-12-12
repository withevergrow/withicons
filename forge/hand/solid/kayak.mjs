// forge/hand/solid/kayak.mjs — solid kayak: a long low hull pointed at both ends with a cockpit cut out, crossed by a separate diagonal double-blade paddle with a clear gap around its shaft.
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
  const paddle = unionSets([stroke('M4.75 20L19.25 4', 1.75), ell(4.75, 20, 1.6, 2.75, 42), ell(19.25, 4, 1.6, 2.75, 42)])
  let hull = shape('M1.5 14.25C5 13 8.5 12.5 12 12.5S19 13 22.5 14.25C19.5 16.75 16 18.25 12 18.25S4.5 16.75 1.5 14.25Z')
  hull = cut(hull, shape(rr(12.75, 13.25, 17, 14.75, 0.75)), dilate(paddle, 1))
  return [
    ['path', { d: D(hull), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(paddle), class: 'wm-a' }],
  ]
}
