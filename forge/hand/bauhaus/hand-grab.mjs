// forge/hand/bauhaus/hand-grab.mjs — a closed blue fist seen from the back: four short rounded knuckles in a row split
// by page gaps over a wide rounded palm, cream fingertip creases curled under, and a yellow thumb tucked across the
// front behind a page moat.
import { pill, rr, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', rr(3.5, 9.5, 20.5, 21, [1.5, 1.5, 5.5, 5.5])],
      ['cut', seg2(7.75, 5, 7.75, 10.25, 0.9), seg2(12, 4, 12, 10.25, 0.9), seg2(16.25, 5, 16.25, 10.25, 0.9)],
      ['c3', pill(3.5, 6.5, 7.3, 13), pill(8.2, 5, 11.55, 13), pill(12.45, 5.25, 15.8, 13), pill(16.7, 6.5, 20.5, 13)],
      ['tint', seg2(9.75, 13.25, 11, 13.25, 1), seg2(13.75, 13.25, 15, 13.25, 1), seg2(17.75, 13.25, 19, 13.25, 1)],
      ['cut', seg2(5.25, 17.5, 11.25, 15, 4.75)],
      ['c2', seg2(5.25, 17.5, 11.25, 15, 2.75)],
    ]),
  ]
}
