// forge/hand/solid/fishing-rod.mjs — solid fishing rod: a thick diagonal rod with a heavier grip and a reel disc at its butt, and a line hanging from the tip to a clear J hook.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let rod = unionSets([
    stroke('M3.5 20.5L18.5 4.5', 2.25),
    stroke('M3.25 20.75L6.75 17', 3.25),
    disc(9.75, 17.5, 2.5),
  ])
  rod = cut(rod, disc(9.75, 17.5, 0.9))
  const line = unionSets([
    stroke('M18.5 4.5Q20.25 4.75 20.25 7V16.5', 1.5),
    stroke('M20.25 15.5V17.75A2.25 2.25 0 0 1 15.75 17.75V16.25', 2),
    shape('M14.5 17.25L15.75 14.5L17 17.25Z'),
  ])
  return [
    ['path', { d: D(rod), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(line), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
