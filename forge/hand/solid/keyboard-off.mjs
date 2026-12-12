// forge/hand/solid/keyboard-off.mjs — solid keyboard switched off: a keyboard slab with three rows of chunky key cutouts and a space bar, crossed by a slash that clears a wide gap through the slab.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let kb = shape(rr(1.5, 4.5, 22.5, 19.5, 2.5))
  const keys = []
  for (const x of [4, 7.5, 11, 14.5, 18]) keys.push(shape(rr(x, 7, x + 2, 9, 0.5)))
  for (const x of [5.75, 9.25, 12.75, 16.25]) keys.push(shape(rr(x, 10.5, x + 2, 12.5, 0.5)))
  keys.push(shape(rr(7, 14, 17, 16, 0.6)))
  const slash = stroke('M2.5 2.5L21.5 21.5', 2)
  kb = cut(kb, ...keys, stroke('M2.5 2.5L21.5 21.5', 5))
  return [
    ['path', { d: D(kb), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(slash), class: 'wm-s' }],
  ]
}
