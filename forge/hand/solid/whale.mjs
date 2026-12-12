// forge/hand/solid/whale.mjs — solid whale facing left: a large rounded body with an eye and a belly groove, a tail stock sweeping up into a forked fluke with a clear gap above the back, and a separate Y-shaped water spout over the head.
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
  const BODY = 'M2.5 13.5C2.5 10 5.5 7.75 9.5 7.75C13.5 7.75 16.25 10.25 17.5 13.25L18 15C17 18 13.5 19.5 9.5 19.5C5 19.5 2.5 17.25 2.5 13.5Z'
  let body = unionSets([shape(BODY), stroke('M15.5 16.25C18.5 15.75 19.75 13.5 19.75 10.25', 2.5),
    shape('M19.75 11C19 8.75 17.5 7.25 15.75 6.75C17.75 6.25 19.25 6.75 19.75 7.5C20.25 6.5 21.5 5.75 22.5 6C21.75 7 20.75 8.75 19.75 11Z')])
  body = cut(body, stroke('M4 15.5C7 17.5 12 17.75 15.75 15.75', 1), disc(6.5, 12.25, 0.85))
  const spout = stroke('M8.75 5.5V3.75M8.75 3.75C8 2.75 7 2.25 5.75 2.5M8.75 3.75C9.5 2.75 10.5 2.25 11.75 2.5', 1.5)
  return [
    ['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(spout), class: 'wm-s' }],
  ]
}
