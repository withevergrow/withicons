// forge/hand/bauhaus/cctv.mjs: a blue bullet camera tilted down on an ink wall arm, with a big red lens bezel, cream glass and black pupil on its front and a yellow sun hood.
import { rr, circle, dot, bar, rot, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })
const T = s => rot(s, 14, 9, 11.5)

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', rr(2, 11, 4.5, 21, 1.25), bar([[3.5, 17], [9, 17], [9, 11.5]], 2.25)],
      ['c3', T(rr(3.5, 5, 16.5, 11.5, 2.5))],
      ['c2', T(rr(3, 3.25, 17.5, 5.75, 1.25))],
      ['c1', T(circle(16.75, 8.25, 4.25))],
      ['tint', T(circle(16.75, 8.25, 2.6))],
      ['ink', T(dot(16.75, 8.25, 1.3))],
      ['tint', T(dot(7.25, 8.25, 0.9))],
    ]),
  ]
}
