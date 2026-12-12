// forge/hand/solid/avatar-unicorn.mjs — side-profile unicorn head facing left: long spiral horn (grooves cut across it), pointed ear, eye and nostril cut out, and a flowing lobed mane set off from the neck by a paper channel.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const HEAD = 'M12.5 6.6C10.6 6.6 9.1 7.6 8.1 9L4.3 13.5C3.5 14.5 3.8 16.1 5.1 16.5L6.9 16.9C8.1 17.2 9.3 16.7 10.1 15.9C10.7 15.3 11.6 15.5 11.6 16.3L10.6 22H18.4C18.4 17 17.6 12.6 16.1 9.6C15.3 7.9 14.1 6.6 12.5 6.6Z'
const EAR = 'M11.9 7.6L12.9 3.1C13.1 2.5 13.8 2.5 14 3.1L15.6 8.2Z'
const MANE = 'M12.5 4.6C14.6 2.6 18.4 3 19.6 5.6C21.6 6.6 22 9.4 20.7 11C22.2 12.6 22.2 15.4 20.8 16.9C21.9 18.4 21.6 21 20.3 22H15.5C16 17.5 15 12.5 12.5 4.6Z'

export default function render() {
  const head = unionSets([shape(HEAD), shape(EAR)])
  const mane = cut(shape(MANE), dilate(head, 1)).filter(r => Math.abs(area(r)) > 1)
  const face = cut(head, disc(9.7, 10.9, 0.95), disc(5.4, 14.7, 0.5))
  // horn: tapered cone from the forehead up-left, spiral grooves cut across it
  const hornRaw = shape('M8.7 9.7L4.1 2.4C3.95 2.15 4.25 1.95 4.45 2.15L10.7 7.9Z')
  const horn = cut(hornRaw, stroke('M5.5 5.2L6.7 4.1', 0.7), stroke('M6.9 7.1L8.5 5.7', 0.7))
  return [
    ['path', { d: D(face) + D(mane), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(horn), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
