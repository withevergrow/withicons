// forge/hand/bauhaus/beef.mjs: a steak, a red meat cut with a yellow fat rim along the top, a cream round bone and three dark grill marks.
import { circle, seg2, move, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })
const meat = () => [circle(9.5, 13, 7.25), circle(15.5, 11.5, 6.25)]

export default function render() {
  return [
    ...tag('wm-k', [
      ['c2', meat().map(s => move(s, -0.75, -1.25))],
      ['c1', meat()],
      ['tint', circle(16, 11, 2.5)],
      ['c1', dot(16, 11, 0.9)],
      ['shadow', seg2(5.5, 15, 9, 11.5, 1), seg2(7, 18, 11.5, 13.5, 1), seg2(10.5, 19, 13.5, 16, 1)],
    ]),
  ]
}
