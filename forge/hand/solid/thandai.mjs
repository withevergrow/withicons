// forge/hand/solid/thandai.mjs — solid thandai: a tall tumbler shown half-empty above a wavy fill line and solid with the drink below, two almonds floating in it and a bent straw rising out to the right.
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
  let glass = shape('M5 7.5H19L17.4 20.6Q17.25 21.75 16 21.75H8Q6.75 21.75 6.6 20.6Z')
  glass = cut(glass,
    shape('M6.75 9H17.25L16.95 11.6Q14.25 10.6 12 11.6Q9.75 12.6 7.05 11.6Z'),
    shape('M9.2 16.6Q9.6 14.6 11.4 14.4Q11.2 16.4 9.2 16.6Z'),
    shape('M12.6 18.9Q13.2 17 15 16.9Q14.6 18.9 12.6 18.9Z'))
  const straw = stroke('M13.25 10.25L14.75 3.5L18.5 1.75', 1.6)
  return [
    ['path', { d: D(glass), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(cut(straw, shape('M6 9H17.25V11.75H6Z'))), class: 'wm-a' }],
  ]
}
