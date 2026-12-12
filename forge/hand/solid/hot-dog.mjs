// forge/hand/solid/hot-dog.mjs — solid hot dog on a diagonal: a thick sausage with rounded ends poking out of a bun whose back and front halves frame it with clear gaps, and one wavy mustard line cut along the sausage.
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

const ROT = -35 * Math.PI / 180
const rot = set => set.map(r => transform(r, { rotate: ROT, about: [12, 12] }))
export default function render() {
  const bun = rot(unionSets([shape('M3.5 8.75C3.5 6.25 7 4.75 12 4.75S20.5 6.25 20.5 8.75Z'), shape('M3.5 15.25H20.5C20.5 17.75 17 19.25 12 19.25S3.5 17.75 3.5 15.25Z')]))
  const dog = rot(cut(shape(rr(1, 9.75, 23, 14.25, 2.25)), stroke('M5 12.25C6.25 11 7.5 11 8.75 12.25S11.25 13.5 12.5 12.25S15 11 16.25 12.25S18.75 13.5 19.75 12.25', 0.9)))
  return [
    ['path', { d: D(bun), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(dog), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
