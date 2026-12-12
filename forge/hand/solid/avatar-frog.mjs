// forge/hand/solid/avatar-frog.mjs — solid frog face: a wide round head with two raised eye domes on top, eyes with pupils knocked out, two nostrils and a wide smile cut across.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

const ell = (cx, cy, rx, ry) => normalize(circle(0, 0, 1, 0.02).map(([x, y]) => [cx + x * rx, cy + y * ry]))

export default function render() {
  let head = unionSets([ell(12, 14.25, 9.75, 6.75), disc(7, 7.25, 3.75), disc(17, 7.25, 3.75)])
  head = cut(head,
    disc(7, 7.25, 2.1), disc(17, 7.25, 2.1),
    disc(10.75, 12, 0.55), disc(13.25, 12, 0.55),
    stroke('M5.75 14.25C8.5 17.5 15.5 17.5 18.25 14.25', 1.3))
  const pupils = unionSets([disc(7.4, 7.5, 1), disc(16.6, 7.5, 1)])
  return [['path', { d: D(unionSets([head, pupils])), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
