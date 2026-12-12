// forge/hand/solid/avatar-dino.mjs — friendly dino avatar: a smooth head-and-neck rising from the bottom-left, a row of back spikes, eye, nostril and a wide smile cut out.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const BODY = 'M5.4 22C5.2 17.6 5.6 12.6 6.6 9C7.4 5.6 9.6 3.6 13 3.6H17C19.6 3.6 21.4 5.4 21.4 7.8C21.4 10.2 19.6 12 17 12H14.2C13 12 12.4 12.8 12.4 14V22Z'

export default function render() {
  const spikes = unionSets([
    shape('M5.6 20.4L2.6 18.4L5.5 16.6Z'),
    shape('M5.8 15.2L3 13L6.3 11.4Z'),
    shape('M6.8 9.9L4.4 7.2L8 6.3Z'),
    shape('M8.8 5.4L7.7 2.4L11.4 3.9Z'),
  ])
  const ink = cut(unionSets([shape(BODY), spikes]),
    disc(15.2, 6.8, 1.1), disc(19.7, 6.4, 0.5),
    stroke('M14.6 9.4C16.2 10.4 18.4 10.4 19.8 9.2', 0.9))
  return [['path', { d: D(ink), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
