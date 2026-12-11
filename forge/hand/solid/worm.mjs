// forge/hand/solid/worm.mjs — solid earthworm: one thick round-capped S-curve body rising to a rounded head with an eye, crossed by three thin ring grooves.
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

export default function render() {
  const C = 'M3.5 17.5C3.5 14.25 6.5 13 9 14.5C11.5 16 12.75 19 16 18.5C19 18 19.75 14.5 19.25 8.5'
  let body = unionSets([solid(ribbon(parsePath(C, 0.1)[0].pts, (t, i, u) => 3.25 + 1.25 * u)), disc(3.5, 17.5, 1.6), disc(19.25, 8.5, 2.25)])
  body = cut(body,
    stroke('M5.5 12.25L6 16.25', 0.8),
    stroke('M11.25 13.75L10.25 17.75', 0.8),
    stroke('M15.5 16.25L16.25 20.25', 0.8),
    stroke('M17 12.5L21.25 13', 0.8),
    disc(19.75, 8.25, 0.8))
  return [['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
