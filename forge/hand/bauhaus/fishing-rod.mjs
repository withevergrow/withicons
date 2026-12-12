// forge/hand/bauhaus/fishing-rod.mjs — a fishing rod: a bold ink rod with a red grip block and a yellow reel, its
// line dropping from the tip to a blue fish on the hook (wm-a, it bobs).
import { circle, poly, seg2, lens, stroke } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', seg2(3, 21, 17.5, 3.5, 2.25), stroke('M17.5 3.5C19 4.5 19.25 6 19.25 9.25', 1.25)],
      ['c1', seg2(3, 21, 7.5, 15.75, 3.75)],
      ['c2', circle(10.25, 17.25, 2.5)],
      ['shadow', circle(10.25, 17.25, 0.8)],
    ]),
    ...tag('wm-a', [
      ['c3', lens(19.25, 9.75, 19.25, 18.5, 2.75), poly([[19.25, 17.5], [22, 21.75], [16.5, 21.75]], [0, 1, 1])],
      ['tint', circle(19.25, 12, 0.85)],
    ]),
  ]
}
