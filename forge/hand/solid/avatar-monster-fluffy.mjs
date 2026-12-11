// forge/hand/solid/avatar-monster-fluffy.mjs — solid fluffy monster: a round furball with a few big scalloped tufts, two eyes with pupils and a simple open grin with two fangs.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const bumps = []
  // fur scallops around the head, flatter at the feet
  for (const a of [-90, -55, -20, 15, 50, 130, 165, 200, 235]) {
    const t = a * Math.PI / 180
    bumps.push(disc(12 + 7.6 * Math.cos(t), 12 + 7.6 * Math.sin(t), 2.4))
  }
  let body = unionSets([disc(12, 12, 8), shape(rr(6.5, 17, 17.5, 21.5, 1.5)), ...bumps])
  body = cut(body,
    disc(9, 10.5, 2.1), disc(15, 10.5, 2.1),
    shape('M7.75 14H16.25Q16.25 18.25 12 18.25Q7.75 18.25 7.75 14Z'))
  const fangs = unionSets([shape('M8.6 13.5H11L9.8 16.25Z'), shape('M13 13.5H15.4L14.2 16.25Z')])
  const eyes = unionSets([disc(9.4, 10.9, 1), disc(15.4, 10.9, 1)])
  return [
    ['path', { d: D(unionSets([body, fangs])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(eyes), class: 'wm-a' }],
  ]
}
