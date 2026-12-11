// forge/hand/solid/egg-fried.mjs — solid fried egg from above: a wide irregular sprawling white with a ring gap around a smaller yolk offset up-left that carries a shine cutout.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

const WHITE = 'M10 3C13 2.25 15.5 3.75 16.5 5.75C19.75 5.5 22.5 8 22.25 11.25C22 13.75 20 14.5 20.25 16.75C20.5 19.75 17.5 21.25 14.75 20.5C13 20 11.5 21.75 8.5 21.25C5 20.75 4.25 18 3.25 16.25C1.5 13.75 1.25 10.25 2.75 8C4 6 6.5 3.75 10 3Z'
export default function render() {
  const yolk = disc(10.25, 11, 3.75)
  const white = cut(shape(WHITE), dilate(yolk, 1.1))
  const y = cut(yolk, stroke('M8.25 11A2 2 0 0 1 10.25 9', 1.1))
  return [
    ['path', { d: D(white), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(y), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
