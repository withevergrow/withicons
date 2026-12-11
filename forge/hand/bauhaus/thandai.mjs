// forge/hand/bauhaus/thandai.mjs — thandai: an orange clay kulhad seen from just above, its mouth full of cream milk,
// a red rose petal floating on top and a blue straw; replaces a blue bucket that read as a pail of ink.
import { poly, ellipse, lens, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [['c3', seg2(14.5, 8, 18.5, 2.5, 1.75)]]),
    ...tag('wm-k', [
      ['c4', poly([[4.5, 8], [19.5, 8], [17, 21.5], [7, 21.5]], [0, 0, 2, 2]), ellipse(12, 8, 7.5, 2.75)],
      ['tint', ellipse(12, 8.1, 6, 1.6)],
    ]),
    ...tag('wm-a', [
      ['c3', seg2(14.5, 8, 15.75, 6.25, 1.75)],
      ['c1', lens(7.75, 8.25, 11.75, 7.5, 1.1)],
    ]),
  ]
}
