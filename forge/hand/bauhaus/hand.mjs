// forge/hand/bauhaus/hand.mjs: an open blue hand, four rounded fingers split by thin gaps, a thumb out to the left and a cream palm crease arc.
import { pill, rr, seg2, arc } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', pill(6.5, 4.5, 9.5, 13), pill(10, 2, 13, 13), pill(13.5, 3, 16.5, 13), pill(17, 6, 20, 14),
        rr(6.5, 10.5, 20, 22, [0, 0, 5, 5]), seg2(8.5, 17, 3.75, 11.5, 3.25)],
      ['tint', arc(7.5, 21.5, 6.25, -72, -30, 1.25)],
    ]),
  ]
}
