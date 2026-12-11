// forge/hand/solid/crutch.mjs — solid underarm crutch, upright: a curved arm-cuff pad on top, two straight rails joined by a grip bar that merge in a U into one shaft, and a separate wide rubber tip.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const pad = stroke('M6 2.75Q12 5.25 18 2.75', 2.5)
  const frame = stroke('M8.25 4.5V12Q8.25 15.5 12 15.5Q15.75 15.5 15.75 12V4.5M12 15.5V19', 2)
  const grip = shape(rr(8, 8.5, 16, 10.75, 0.5))
  const tip = shape('M10.25 19.75H13.75Q14.5 19.75 14.5 20.5V21.25Q14.5 22.25 13.5 22.25H10.5Q9.5 22.25 9.5 21.25V20.5Q9.5 19.75 10.25 19.75Z')
  return [
    ['path', { d: D(unionSets([pad, frame, grip])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(tip), class: 'wm-a' }],
  ]
}
