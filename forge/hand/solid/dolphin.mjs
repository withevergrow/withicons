// forge/hand/solid/dolphin.mjs — solid leaping dolphin: a fat arched body with a rounded melon and a clear beak, a swept dorsal fin, a forked tail fluke, an eye, and one pectoral flipper set off by a groove.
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
  let body = unionSets([
    shape('M21.6 12.1C21.95 12.3 22 12.75 21.6 12.8L19.5 12.9C17.5 12 15 11.5 12.5 12.25C9.5 13.25 7.25 16 6.5 18.75L4.5 18.5C4.75 16.5 5.25 14.5 6.25 12.5C8 8.75 11.75 6.5 15.75 6.75C17.75 6.9 19.25 8 19.75 10Z'),
    shape('M10 8.5C10.25 6.25 9.75 4.5 8.75 3C11.25 3.25 13.5 4.75 14.25 7.25Z'),
    shape('M5.25 17.75C3.25 18 1.75 19.5 1.5 21.75C2.75 20.75 4 20.5 5 20.75C5.75 19.75 7.25 19.25 8.75 19.5C7.75 18.25 6.5 17.5 5.25 17.75Z'),
    shape('M11 12.75C11.25 14.75 10.5 16.5 9.25 17.75C11.75 17.5 13.5 16 14.25 13Z'),
  ])
  body = cut(body, stroke('M10.25 13.25C11.5 12.25 13.5 11.75 15.25 12.25', 0.85), disc(17.25, 9.25, 0.8))
  return [['path', { d: D(body), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
