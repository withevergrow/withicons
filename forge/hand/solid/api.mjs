// forge/hand/solid/api.mjs — API as heavy curly braces around a request/response pair of arrows (data in, data out), replacing the toy-brick block.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const BRACES = 'M7.2 3.5H6.6C5.4 3.5 4.8 4.2 4.8 5.4V9.4C4.8 10.8 4.2 12 2.8 12C4.2 12 4.8 13.2 4.8 14.6V18.6C4.8 19.8 5.4 20.5 6.6 20.5H7.2' +
  'M16.8 3.5H17.4C18.6 3.5 19.2 4.2 19.2 5.4V9.4C19.2 10.8 19.8 12 21.2 12C19.8 12 19.2 13.2 19.2 14.6V18.6C19.2 19.8 18.6 20.5 17.4 20.5H16.8'

export default function render() {
  const braces = stroke(BRACES, 2.1)
  const arrows = unionSets([
    stroke('M8.8 9H13.2', 2), shape('M12.4 6.2L16.2 9L12.4 11.8Z'),
    stroke('M15.2 15H10.8', 2), shape('M11.6 12.2L7.8 15L11.6 17.8Z'),
  ])
  return [
    ['path', { d: D(braces), class: 'wm-k' }],
    ['path', { d: D(arrows), class: 'wm-a' }],
  ]
}
