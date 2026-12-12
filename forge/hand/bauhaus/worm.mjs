// forge/hand/bauhaus/worm.mjs — a thick red earthworm arched on one clean S curve, round head on the right with an
// ink eye, and three cream segment rings across the body.
import { stroke, circle, dot, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c1', stroke('M3.5 17.5C3.5 11 9.5 9.5 12 14.25S18.5 18.5 19.25 10', 4), circle(19.25, 9.25, 2.75)],
      ['tint', seg2(4.4, 12.6, 7.1, 14.1, 1), seg2(9.25, 10.75, 10.5, 13.5, 1), seg2(15.6, 15.4, 17.4, 17.4, 1)],
      ['ink', dot(20.1, 8.5, 0.9)],
    ]),
  ]
}
