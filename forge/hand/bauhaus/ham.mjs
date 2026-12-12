// forge/hand/bauhaus/ham.mjs: a red ham leg, round at the lower left and tapering up-right to an ink bone with a two-knob end, a cream fat ring on its cut face; replaces a yellow egg that read as a drumstick.
import { drop, ring, seg2, circle, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c1', drop(9.5, 14.5, 7, 17.5, 6.5, 2)],
      ['tint', ring(8.75, 15.25, 4.25, 3)],
      ['c4', circle(8.75, 15.25, 1.25)],
    ]),
    ...tag('wm-a', [
      ['ink', join(seg2(15.5, 8.5, 18.75, 5.25, 2.25), circle(18, 3.5, 1.6), circle(20.5, 6, 1.6))],
    ]),
  ]
}
