// forge/hand/solid/dhak.mjs — a wide solid barrel drum in the dholak language (banded heads, a zig-zag of cords running head to head) with two sticks resting over its top-right.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const BARREL = 'M5 10.4C9 9.2 15 9.2 19 10.4C21.6 12.4 21.6 18.6 19 20.6C15 21.8 9 21.8 5 20.6C2.4 18.6 2.4 12.4 5 10.4Z'

export default function render() {
  const drum = cut(shape(BARREL),
    stroke('M6.4 9.9C5.4 13.2 5.4 17.8 6.4 21.1', 1),
    stroke('M17.4 9.9C18.4 13.2 18.4 17.8 17.4 21.1', 1),
    stroke('M6.6 11L17.4 13.3M17.4 13.3L6.6 15.6M6.6 15.6L17.4 17.9M17.4 17.9L6.6 20.2', 1.1),
    ell(4.4, 15.5, 0.75, 3.3))
  const sticks = cut(unionSets([stroke('M10.6 9.2L17.4 2.6', 1.5), stroke('M13.6 9.6L21.2 5', 1.5)]), dilate(shape(BARREL), 0.9))
  return [
    ['path', { d: D(drum), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(sticks), class: 'wm-a' }],
  ]
}
