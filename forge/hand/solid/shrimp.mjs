// forge/hand/solid/shrimp.mjs — solid shrimp: a simple C-curled body that tapers from a round head (eye cut out, one long antenna) to a fan tail, split into segments by four thin ring grooves.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, solid, dilate } from '../../kernel/bool.mjs'
import { ribbon } from '../../kernel/geom.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

const R = 6.25, CX = 11.25, CY = 12.25
const at = a => [CX + R * Math.cos(a * Math.PI / 180), CY + R * Math.sin(a * Math.PI / 180)]
export default function render() {
  const pts = []
  for (let a = -55; a >= -296; a -= 3) pts.push(at(a))
  let body = unionSets([
    solid(ribbon(pts, (t, i, u) => 6 - 3.25 * u)),
    disc(...at(-55), 3),
    shape('M13.75 17.5C15.5 15.75 17.75 14.75 20.25 14.75C19.5 15.75 19.5 16.75 20 17.5C20.75 17.5 21.75 18 22.25 19C20.75 19.25 19.75 20 19.25 21.5C17.5 20.75 15.75 19.75 14.75 19.25Z'),
  ])
  const ring = a => { const [x0, y0] = [CX + (R - 4) * Math.cos(a * Math.PI / 180), CY + (R - 4) * Math.sin(a * Math.PI / 180)]; const [x1, y1] = [CX + (R + 4) * Math.cos(a * Math.PI / 180), CY + (R + 4) * Math.sin(a * Math.PI / 180)]; return stroke(`M${x0.toFixed(2)} ${y0.toFixed(2)}L${x1.toFixed(2)} ${y1.toFixed(2)}`, 0.85) }
  body = cut(body, ring(-110), ring(-160), ring(-205), ring(-245), disc(15.5, 6.75, 0.85))
  const feelers = stroke('M16.75 5.5C18.5 3.25 21.25 3.25 22 5.5', 1.25)
  return [['path', { d: D(unionSets([body, feelers])), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
