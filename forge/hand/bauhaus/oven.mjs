// forge/hand/bauhaus/oven.mjs: a front-view blue oven: a black control panel with three yellow knobs, a cream bar handle and a big black window glowing yellow, on two small feet.
import { rr, pill, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', pill(4.75, 19.5, 7.75, 22.25), pill(16.25, 19.5, 19.25, 22.25)],
      ['c3', rr(2.5, 2.5, 21.5, 21, 2.5)],
      ['ink', rr(4.5, 4.25, 19.5, 7.25, 1.25)],
      ['c2', dot(7.5, 5.75, 1), dot(10.75, 5.75, 1), dot(14, 5.75, 1)],
      ['tint', pill(15.75, 5.25, 18, 6.25), pill(5.5, 9.25, 18.5, 10.75)],
      ['ink', rr(4.5, 12.25, 19.5, 19, 1.5)],
    ]),
    ...tag('wm-a', [
      ['c2', rr(6.5, 14.25, 17.5, 17, 1.25)],
    ]),
  ]
}
