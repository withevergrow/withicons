// forge/hand/bauhaus/hand-metal.mjs: the rock horns: a blue fist with the index and pinky raised as two tall clear fingers, the middle and ring curled as knuckles and a yellow thumb laid across them; replaces a mitten with a squiggle.
import { rr, pill, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', rr(4.5, 11, 19.5, 21.5, [1.5, 1.5, 5, 5.5])],
      ['cut', seg2(8.6, 1, 8.6, 12, 1), seg2(12, 7, 12, 12, 1), seg2(15.4, 1, 15.4, 12, 1)],
      ['c3', pill(4.5, 2, 8.1, 13), pill(15.9, 3.5, 19.5, 13), pill(9.1, 8.25, 11.5, 13), pill(12.5, 8.25, 14.9, 13)],
      ['cut', seg2(4.25, 17.5, 13.5, 13.75, 4.75)],
      ['c2', seg2(4.25, 17.5, 13.5, 13.75, 2.75)],
    ]),
  ]
}
