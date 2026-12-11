// forge/hand/solid/git-cherry-pick.mjs — solid git cherry-pick: a horizontal commit line with a big solid cherry commit on it (stem and leaf on top), and a picked commit ring at the top left whose curved arrow drops onto the line.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let main = unionSets([stroke('M2 17.5H22', 2), disc(14.5, 17.5, 3.5)])
  const arrow = unionSets([stroke('M8.25 6H11.5Q14.5 6 14.5 9V10.5', 2), shape('M11.75 10.25H17.25L14.5 13.25Z')])
  const src = cut(disc(5, 6, 3), disc(5, 6, 1.25))
  return [
    ['path', { d: D(main), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(src), 'fill-rule': 'evenodd', class: 'wm-a' }],
    ['path', { d: D(arrow), class: 'wm-s' }],
  ]
}
