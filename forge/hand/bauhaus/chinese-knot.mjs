// forge/hand/bauhaus/chinese-knot.mjs: a red lucky knot on an ink cord: a diamond woven with a cream lattice (one centre crossing), two red ear loops and a yellow bead over a red and a yellow tassel.
import { poly, rr, ring, seg2, stroke, circle, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', seg2(12, 1.25, 12, 4.5, 1.75)],
      ['c1', ring(5, 9.25, 2.6, 1.15), ring(19, 9.25, 2.6, 1.15)],
      ['c1', poly([[12, 3.25], [18, 9.25], [12, 15.25], [6, 9.25]], 1.75)],
      ['tint', stroke('M12 6.25L15 9.25L12 12.25L9 9.25Z', 1.25), stroke('M10.5 7.75L13.5 10.75M13.5 7.75L10.5 10.75', 1.25)],
    ]),
    ...tag('wm-a', [
      ['ink', seg2(12, 15, 12, 16.5, 1.5)],
      ['c1', rr(9.25, 17.5, 11.75, 22.75, [0.9, 0.9, 1.25, 1.25])],
      ['c2', rr(12.25, 17.5, 14.75, 22.75, [0.9, 0.9, 1.25, 1.25])],
      ['c2', rr(8.75, 16.25, 15.25, 18.25, 1)],
    ]),
  ]
}
