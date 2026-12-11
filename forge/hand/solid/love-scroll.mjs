// forge/hand/solid/love-scroll.mjs — solid love scroll: an unrolled sheet between two rolled ends carrying one outlined heart, with a quill standing apart on the right, its nib resting near the bottom roll.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const rolls = unionSets([shape(rr(1.75, 1.75, 14.75, 5.25, 1.75)), shape(rr(1.75, 18.75, 14.75, 22.25, 1.75))])
  const sheet = shape('M3.25 5.25H13.25V18.75H3.25Z')
  const heartHole = shape('M8.25 16.25L4.9 12.9Q4 12 4.25 10.7Q4.6 9.1 6.1 9Q7.4 8.95 8.25 10.1Q9.1 8.95 10.4 9Q11.9 9.1 12.25 10.7Q12.5 12 11.6 12.9Z')
  let paper = unionSets([cut(sheet, dilate(rolls, 0.75)), rolls])
  paper = cut(paper, heartHole, disc(3.6, 3.5, 0.65), disc(3.6, 20.5, 0.65))
  const heart = erode(heartHole, 1.1)
  const quill = unionSets([
    shape('M22.25 1.75Q22.75 7.75 19 12.5Q18 13.75 16.75 14.25Q16.5 11.25 17.5 8.5Q19 4.25 22.25 1.75Z'),
    stroke('M18.5 11.75L16.25 20.75', 1.25),
    shape('M15.6 20.25L16.9 20.6L16 22.25Z'),
  ])
  const q = cut(quill, stroke('M21.25 3.5L18.25 11.75', 0.6))
  return [
    ['path', { d: D(paper), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(heart), class: 'wm-a' }],
    ['path', { d: D(q), 'fill-rule': 'evenodd', class: 'wm-s' }],
  ]
}
