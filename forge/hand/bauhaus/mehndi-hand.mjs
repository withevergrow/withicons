// forge/hand/bauhaus/mehndi-hand.mjs: an open yellow palm with four separate rounded fingers and a thumb, one bold red henna flower on the palm and red henna tips on the fingers.
import { pill, rr, seg2, circle, lens, around, join, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const petal = lens(12, 15.5, 12, 11.25, 1.5)
  return [
    ...tag('wm-k', [
      ['c2', pill(6.25, 4.5, 9.25, 13), pill(9.75, 2, 12.75, 13), pill(13.25, 3, 16.25, 13), pill(16.75, 5.75, 19.75, 14),
        rr(6.25, 10.5, 19.75, 22, [0, 0, 5, 5]), seg2(8.25, 16.5, 3.75, 11.25, 3.25)],
    ]),
    ...tag('wm-a', [
      ['c1', around(lens(12.75, 15.5, 12.75, 11.5, 1.4), 6, 12.75, 15.5)],
      ['tint', dot(12.75, 15.5, 1.1)],
      ['c1', pill(6.25, 4.5, 9.25, 6.5), pill(9.75, 2, 12.75, 4), pill(13.25, 3, 16.25, 5), pill(16.75, 5.75, 19.75, 7.75)],
    ]),
  ]
}
