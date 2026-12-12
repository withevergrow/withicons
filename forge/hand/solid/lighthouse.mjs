// forge/hand/solid/lighthouse.mjs — solid lighthouse: a wide tapered tower split by two stripe cutouts, a railed gallery, a lamp room with a lit window and a domed cap, chunky beams either side, on a ground bar.
import { parsePath, circle, simplify, polyD, area } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.12).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.12))
const stroke = (d, w) => unionSets(parsePath(d, 0.12).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.03, true), true)).join('')
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  let tower = shape('M8.5 10.5H15.5L17 20H7Z')
  tower = cut(tower, shape('M6 12.75H18V14H6Z'), shape('M6 16.25H18V17.5H6Z'), shape(rr(10.75, 17.75, 13.25, 20.5, 1.25)))
  const gallery = shape(rr(7.25, 8.5, 16.75, 9.75, 0.6))
  const lamp = cut(unionSets([shape(rr(9.5, 4.75, 14.5, 8.75, 0.5)), shape('M9 5.25Q9 2 12 1.75Q15 2 15 5.25Z')]), shape(rr(10.75, 5.75, 13.25, 7.75, 0.5)))
  const ground = shape(rr(2, 20.25, 22, 22, 0.875))
  const beams = unionSets([shape('M7.75 5.5L2.25 3.25Q1.5 3 1.5 3.75V8.25Q1.5 9 2.25 8.75L7.75 7.25Z'), shape('M16.25 5.5L21.75 3.25Q22.5 3 22.5 3.75V8.25Q22.5 9 21.75 8.75L16.25 7.25Z')])
  return [
    ['path', { d: D(unionSets([tower, gallery, ground])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(lamp), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(beams), class: 'wm-s' }],
  ]
}
