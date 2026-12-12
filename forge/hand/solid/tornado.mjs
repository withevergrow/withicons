// forge/hand/solid/tornado.mjs — solid tornado: a funnel of five stacked, tapering, slightly bowed bands with even gaps that drift side to side as they narrow, ending in a small tip.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

// one band of the funnel: a gently bowed, round-capped stroke from x0 to x1 at height y
const band = (x0, x1, y, w) => stroke(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 0.8} ${x1} ${y}`, w)

export default function render() {
  const top = band(3, 21, 3.25, 2.75)
  const rest = unionSets([
    band(5.5, 19.5, 7.75, 2.5),
    band(5.75, 15.75, 12, 2.25),
    band(9.25, 16.25, 15.9, 2),
    band(8.75, 12.25, 19.6, 1.75),
  ])
  return [
    ['path', { d: D(top), class: 'wm-k' }],
    ['path', { d: D(rest), class: 'wm-a' }],
  ]
}
