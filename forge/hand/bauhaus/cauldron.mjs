// forge/hand/bauhaus/cauldron.mjs: a round-bellied ink cauldron with a rim, side handles and three short legs, a green brew bulging over the rim and green bubbles rising.
import { circle, pill, arc, seg2, ehalf, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', seg2(7.5, 19, 6.5, 22, 2), seg2(12, 20.5, 12, 22.25, 2), seg2(16.5, 19, 17.5, 22, 2)],
      ['ink', circle(12, 14, 7)],
      ['cut', pill(4, 10.75, 20, 11.5)],
      ['ink', arc(5.25, 12.75, 1.75, 95, 265, 1.5), arc(18.75, 12.75, 1.75, -85, 85, 1.5)],
      ['accent', ehalf(12, 8.5, 6.5, 2.75, 'n')],
      ['ink', pill(3, 8, 21, 10.75)],
      ['tint', arc(12, 14.25, 4.75, 125, 165, 1.25)],
    ]),
    ...tag('wm-s', [
      ['accent', circle(15, 3.75, 1.5), dot(9.75, 4.25, 0.9), dot(12.5, 1.75, 0.7)],
    ]),
  ]
}
