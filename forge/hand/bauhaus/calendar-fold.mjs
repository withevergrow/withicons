// forge/hand/bauhaus/calendar-fold.mjs: the blue calendar of calendar-range (ink ring pegs, ink header bar) with its lower-right corner folded over as a clean yellow dog-ear triangle; replaces a black L-shaped fold that read as a stray bracket.
import { poly, tri, seg2, rr } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', poly([[2.5, 4], [21.5, 4], [21.5, 14.5], [14.5, 21.5], [2.5, 21.5]], [3, 3, 0, 0, 3])],
      ['ink', seg2(7.5, 1.75, 7.5, 6.25, 2), seg2(16.5, 1.75, 16.5, 6.25, 2)],
      ['ink', rr(4.5, 8.25, 19.5, 10, 0.9)],
      ['tint', rr(5.5, 12.5, 8, 15, 0.9), rr(10.75, 12.5, 13.25, 15, 0.9), rr(5.5, 17, 8, 19.5, 0.9)],
    ]),
    ...tag('wm-a', [
      ['c2', tri([21.5, 14.5], [14.5, 14.5], [14.5, 21.5], [0, 1, 0])],
    ]),
  ]
}
