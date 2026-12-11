// forge/hand/solid/beef.mjs — solid steak: a kidney-shaped cut with a fat cap set off by a channel along its top, and a round bone with its marrow cut out.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const STEAK = 'M4.6 6.4C7 3.8 11.4 3.4 14.1 5.1C15.7 6.1 17.1 6.1 18.7 6.4C21.2 6.9 22.4 9.4 21.8 12.1C21.2 15.2 19 17.6 16 18.9C12.8 20.3 8.6 20.7 5.6 19.6C2.9 18.6 1.9 16 2.1 13C2.3 10.2 2.9 8.2 4.6 6.4Z'

export default function render() {
  const ink = cut(shape(STEAK),
    stroke('M4.5 14.6C4.2 11.2 5.2 8.6 7.6 7.2C9.8 5.9 12.2 6 14 7.2C15.6 8.2 17.4 8.3 18.8 8.6C19.4 8.8 19.8 9.3 20 10', 1),
    cut(disc(15.4, 13.2, 2.7), disc(15.4, 13.2, 1.2)),
    stroke('M7.8 12C8.8 13 9.4 14.4 9.2 16', 0.9))
  return [['path', { d: D(ink), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
