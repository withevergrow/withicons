// forge/hand/solid/hand-helping.mjs — solid helping hand: an open palm turned up, seen from the side, with a raised thumb and three stacked fingertips, a sleeve cuff bar at the wrist and a small heart offered above.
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
    shape('M5.5 12.75H10.75L14.4 9.75Q15.5 8.9 16.3 9.8Q17 10.7 16.1 11.55L14 13.5V19.75H5.5Z'),
    stroke('M13 14.5H20.75', 2.5),
    stroke('M13 16.6H21.5', 2.5),
    stroke('M12 18.6H19.75', 2.5),
  ])
  hand = cut(hand, stroke('M15.25 15.55H23', 0.75), stroke('M14.25 17.65H23', 0.75))
  const cuff = shape(rr(1.5, 11.25, 4.25, 21.25, 1))
  const heart = shape('M10.5 8.4C8.2 6.8 6 5.4 6 3.6C6 2.45 6.9 1.6 8 1.6C9 1.6 9.8 2.15 10.5 3.05C11.2 2.15 12 1.6 13 1.6C14.1 1.6 15 2.45 15 3.6C15 5.4 12.8 6.8 10.5 8.4Z')
  return [
    ['path', { d: D(unionSets([hand, cuff])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(heart), class: 'wm-deco' }],
  ]
}
