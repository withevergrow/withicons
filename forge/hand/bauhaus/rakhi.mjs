// forge/hand/bauhaus/rakhi.mjs: a rakhi: a round medallion of eight red petals around a yellow disc and a blue centre bead, tied on an ink thread that ends in a loop on each side.
import { circle, lens, around, ring, seg2, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', seg2(4, 12, 20, 12, 1.5), ring(3.25, 12, 2, 0.9), ring(20.75, 12, 2, 0.9)],
      ['c1', around(lens(12, 12, 12, 4.25, 2.25), 8, 12, 12)],
      ['c2', circle(12, 12, 4)],
    ]),
    ...tag('wm-s', [
      ['c3', circle(12, 12, 2)],
      ['tint', dot(11.4, 11.4, 0.55)],
    ]),
  ]
}
