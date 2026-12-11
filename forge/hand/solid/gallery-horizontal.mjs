// forge/hand/solid/gallery-horizontal.mjs — solid carousel: a centre photo card with a mountain-and-sun picture knocked out, two smaller cards peeking in from the sides and three page dots below.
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
  const sides = unionSets([shape('M1.5 6.5Q1.5 5 3 5H4.75V16H3Q1.5 16 1.5 14.5Z'), shape('M22.5 6.5Q22.5 5 21 5H19.25V16H21Q22.5 16 22.5 14.5Z')])
  let card = shape(rr(6.25, 2.5, 17.75, 18.5, 2))
  card = cut(card, disc(14.6, 6.4, 1.35), shape('M7.75 15.25L11 11.5Q11.6 10.9 12.2 11.5L13.6 13L14.4 12.2Q15 11.6 15.6 12.2L16.25 12.9V15.25Q16.25 16 15.5 16H8.5Q7.75 16 7.75 15.25Z'))
  const dots = unionSets([disc(9, 21.25, 0.9), disc(12, 21.25, 0.9), disc(15, 21.25, 0.9)])
  return [
    ['path', { d: D(sides), class: 'wm-k' }],
    ['path', { d: D(card), 'fill-rule': 'evenodd', class: 'wm-a' }],
    ['path', { d: D(dots), class: 'wm-deco' }],
  ]
}
