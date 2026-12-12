// forge/hand/solid/spray-can.mjs — solid spray can: a tall rounded can with a shine cutout, a separate domed cap with a nozzle button and spout, and three spray dots fanning out to the right.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let can = shape(rr(5, 10, 15, 22, 2))
  can = cut(can, shape(rr(7, 12.5, 8.5, 19.5, 0.75)))
  const cap = unionSets([shape('M5.75 9Q5.75 6.25 10 6.25Q14.25 6.25 14.25 9Z'), shape(rr(8.5, 2.75, 11.75, 5.5, 0.75)), shape(rr(11, 3.25, 13.75, 4.75, 0.5))])
  const dots = unionSets([disc(16.5, 4, 1), disc(19.75, 1.75, 1), disc(20, 6.5, 1)])
  return [
    ['path', { d: D(unionSets([can, cap])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(dots), class: 'wm-s' }],
  ]
}
