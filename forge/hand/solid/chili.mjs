// forge/hand/solid/chili.mjs — solid chili pepper: a plump shoulder tapering into a long curved hooked tip, capped by a leafy calyx with a curled stem (the moving part), separated by a clean gap.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

const BODY = 'M4.25 9.5C4 7.5 5.5 6.75 7.25 6.75C9.5 6.75 10.75 8 11 10.25C11.5 14.5 14.75 17.5 20.25 18.25C21.75 18.5 21.75 20.25 20.5 20.75C12.5 23.75 4.75 17.5 4.25 9.5Z'
export default function render() {
  const cap = unionSets([shape('M3.25 8.75C3.25 6 5 5 7.5 5C10 5 11.5 6.25 11.75 8.75C10.75 7.75 10 8 9.25 7.5C8.5 8.25 7.25 8.25 6.5 7.5C5.5 8.25 4.5 8 3.25 8.75Z'), stroke('M7.5 5.5C7.25 3.75 8.5 2.25 10.5 2.25', 1.5)])
  const body = cut(shape(BODY), dilate(cap, 0.9))
  return [
    ['path', { d: D(body), class: 'wm-k' }],
    ['path', { d: D(cap), class: 'wm-a' }],
  ]
}
