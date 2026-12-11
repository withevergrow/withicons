// forge/hand/solid/door-lock.mjs — solid locked door: a tall door slab with a round knob cut out, and a separate padlock (body with keyhole, tall shackle) standing clear of the door's edge at the bottom right.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const lockBody = cut(shape(rr(13, 14, 22.5, 22, 1.75)), disc(17.75, 17.25, 1.1), shape('M17.25 17.5H18.25L18.6 20H16.9Z'))
  const shackle = stroke('M15.25 13.5V11.25A2.5 2.5 0 0 1 20.25 11.25V13.5', 2)
  let door = shape('M3.5 22V4.25Q3.5 2 5.75 2H13.25Q15.5 2 15.5 4.25V22Z')
  door = cut(door, dilate(shape('M13 24V14.25Q13 13.5 13.6 13L14.25 12.5V11.25A3.5 3.5 0 0 1 21.25 11.25V24Z'), 1.5),
    disc(9.5, 11.75, 1.2))
  return [
    ['path', { d: D(dilate(erode(door, 0.35), 0.35)), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(shackle), class: 'wm-a' }],
    ['path', { d: D(lockBody), 'fill-rule': 'evenodd', class: 'wm-s' }],
  ]
}
