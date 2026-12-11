// forge/hand/solid/person-dancing.mjs — solid dancer: a round head, a sturdy torso, one arm thrown up and one out, the standing leg bent and the other kicked out, at person-walking's limb weight.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const head = disc(13.75, 4.25, 2.75)
  const body = unionSets([
    stroke('M12.75 9L11.75 14', 2.75),
    stroke('M13 9L16.75 7.75L18.75 3.5', 2),
    stroke('M12.5 9.25L9 10.75L5.75 9.25', 2),
    stroke('M11.75 14L9.75 17.75L11 21.75', 2.25),
    stroke('M11.75 14L16 16L19.75 14', 2.25),
  ])
  return [
    ['path', { d: D(unionSets([head, body])), 'fill-rule': 'evenodd', class: 'wm-k' }],
  ]
}
