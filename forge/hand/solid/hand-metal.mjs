// forge/hand/solid/hand-metal.mjs — solid metal horns hand: a fist with the index and pinky raised as horns, the folded middle and ring knuckles between them, and the thumb laid across the folded fingers.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let hand = unionSets([
    stroke('M7.25 13V3.75', 3),
    stroke('M16.75 13V5.75', 2.75),
    shape('M5.75 11.5Q5.75 10.5 6.75 10.5H17.25Q18.25 10.5 18.25 11.5V16.5Q18.25 22 12 22Q5.75 22 5.75 16.5Z'),
    stroke('M10.25 10.25V11.5', 2.4), stroke('M13.5 10.25V11.5', 2.4),
  ])
  hand = cut(hand,
    stroke('M8.75 9V12.25', 0.9), stroke('M11.85 9.25V12.25', 0.9), stroke('M15.1 9.25V12.25', 0.9),
    stroke('M4.5 13.75H13.75Q15.75 13.75 15.75 15.75V16.75Q15.75 17.75 14.75 17.75H12', 1),
  )
  return [
    ['path', { d: D(hand), 'fill-rule': 'evenodd', class: 'wm-k' }],
  ]
}
