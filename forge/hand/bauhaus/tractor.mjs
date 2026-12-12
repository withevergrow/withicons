// forge/hand/bauhaus/tractor.mjs: a red tractor seen side-on: a tall cab with a cream window over a big ink rear wheel, a long hood over a small front wheel and an ink exhaust stack, all parts spaced apart; replaces a crowded cluster of blobs.
import { rr, circle, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c1', rr(3, 2.5, 12, 13, [2, 2, 0, 1]), rr(11, 8.5, 21.5, 15, [0, 1.75, 1.75, 0])],
      ['ink', seg2(17.5, 3, 17.5, 8, 1.75)],
      ['tint', rr(5.25, 4.75, 9.75, 8.75, 1)],
      ['cut', circle(7.5, 16.5, 6.25), circle(18.5, 19, 3.75)],
      ['ink', circle(7.5, 16.5, 5.25), circle(18.5, 19, 2.75)],
      ['c2', circle(7.5, 16.5, 2), circle(18.5, 19, 1)],
    ]),
  ]
}
