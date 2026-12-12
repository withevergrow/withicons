// forge/hand/solid/lamp-ceiling.mjs — solid pendant ceiling lamp: a canopy plate, a long thick cord, a flared shade with a cap and a wide lip, and three chunky light rays below.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const lamp = unionSets([
    shape(rr(8.5, 1.5, 15.5, 3.25, 0.85)),
    stroke('M12 2.5V8.5', 2),
    shape(rr(10, 7.5, 14, 9.75, 0.75)),
    shape('M4.5 15.5Q5.25 9.5 12 9.5Q18.75 9.5 19.5 15.5Z'),
    shape(rr(3, 14.75, 21, 16.75, 1)),
  ])
  const rays = unionSets([stroke('M7.25 19.25L5.75 21.5', 2), stroke('M12 19.25V22', 2), stroke('M16.75 19.25L18.25 21.5', 2)])
  return [
    ['path', { d: D(lamp), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(rays), class: 'wm-a' }],
  ]
}
