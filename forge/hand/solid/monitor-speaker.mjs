// forge/hand/solid/monitor-speaker.mjs — solid desktop monitor with a stand beside a separate tall speaker (a tweeter and a cone cut out), with a clear gap between them.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const monitor = cut(shape(rr(1.5, 4, 14.5, 15, 2)), shape(rr(3.5, 6, 12.5, 13, 0.75)))
  const stand = unionSets([shape('M7 15H9V18.5H7Z'), shape(rr(4.5, 18, 11.5, 20, 1))])
  const speaker = cut(shape(rr(16, 3.5, 22.5, 20.5, 1.75)), disc(19.25, 7.25, 1.1), disc(19.25, 14.75, 2.4))
  const cone = disc(19.25, 14.75, 1)
  return [
    ['path', { d: D(unionSets([monitor, stand])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(unionSets([speaker, cone])), 'fill-rule': 'evenodd', class: 'wm-s' }],
  ]
}
