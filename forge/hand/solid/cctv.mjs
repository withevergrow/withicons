// forge/hand/solid/cctv.mjs — bullet security camera angled down to the left: a long housing with a taller lens hood at the front (lens cut out), on an arm from a wall plate.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const rot = (set, deg, about) => set.map(r => transform(r, { rotate: deg * Math.PI / 180, about }))

export default function render() {
  const about = [11, 12]
  const body = shape('M6 9.4H16.6Q18.2 9.4 18.2 11V13Q18.2 14.6 16.6 14.6H6Z')
  const hood = shape('M3.6 7.2L8.2 8.3Q8.8 8.45 8.8 9.1V14.9Q8.8 15.55 8.2 15.7L3.6 16.8Q2.6 17 2.6 16V8Q2.6 7 3.6 7.2Z')
  let cam = unionSets([cut(body, dilate(hood, 0.6)), hood])
  cam = cut(cam, disc(5.4, 12, 1.4), disc(16.2, 12, 0.55))
  cam = rot(cam, -20, about)
  const mount = unionSets([
    stroke('M13.6 9.4V5.8H19', 2), disc(13.6, 9.6, 1.5),
    shape('M19.3 2.5H20.7Q21.7 2.5 21.7 3.5V9.5Q21.7 10.5 20.7 10.5H19.3Z'),
  ])
  return [
    ['path', { d: D(unionSets([cam, mount])), 'fill-rule': 'evenodd', class: 'wm-k' }],
  ]
}
