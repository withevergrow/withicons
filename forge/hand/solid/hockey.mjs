// forge/hand/solid/hockey.mjs — solid ice-hockey stick and puck: a thick shaft with a taped grip angling down into a broad L-shaped blade, and a flat puck sitting just right of the blade with a clear gap.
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
  let stick = unionSets([stroke('M17.75 2.75L9.5 17.5', 2.75), shape('M8.25 16.25L11 17.75L9.5 20.5C9 21.25 8.5 21.5 7.75 21.5H3.25C2.5 21.5 2 21 2 20.25V19.75C2 19 2.5 18.5 3.25 18.5H7Z')])
  stick = cut(stick, stroke('M15.5 5.25L18 6.5', 0.8))
  const puck = cut(shape(rr(13, 17.25, 21, 21.5, 1.75)), stroke('M12.75 19H21.25', 0.85))
  return [
    ['path', { d: D(stick), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(puck), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
