// forge/hand/solid/toran.mjs — solid toran: a fat rounded door bar with three broad solid mango-leaf pendants on short stems (centre one longest, each with a knocked-out vein) and two round beads hanging between them.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
// rounded rectangle path
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

// a mango leaf hanging from (x, y0) to its tip at (x, y1), w wide
const leaf = (x, y0, y1, w) => {
  const h = y1 - y0, m = y0 + h * 0.42
  return shape(`M${x} ${y0}C${x + w * 0.35} ${y0} ${x + w / 2} ${m - h * 0.2} ${x + w / 2} ${m}C${x + w / 2} ${m + h * 0.3} ${x + w * 0.15} ${y1 - h * 0.12} ${x} ${y1}C${x - w * 0.15} ${y1 - h * 0.12} ${x - w / 2} ${m + h * 0.3} ${x - w / 2} ${m}C${x - w / 2} ${m - h * 0.2} ${x - w * 0.35} ${y0} ${x} ${y0}Z`)
}
const vein = (x, y0, y1) => stroke(`M${x} ${y0}V${y1}`, 0.75)

export default function render() {
  const bar = shape(rr(1.75, 2.5, 22.25, 5.5, 1.5))
  const leaves = unionSets([
    stroke('M5 5V8M12 5V8M19 5V8', 1.25),
    cut(leaf(5, 7.5, 18, 6), vein(5, 10, 15)),
    cut(leaf(12, 7.5, 21.75, 6), vein(12, 10, 18.25)),
    cut(leaf(19, 7.5, 18, 6), vein(19, 10, 15)),
    disc(8.5, 7.6, 1.25), disc(15.5, 7.6, 1.25),
  ])
  return [
    ['path', { d: D(bar), class: 'wm-k' }],
    ['path', { d: D(leaves), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
