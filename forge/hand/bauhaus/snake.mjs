// forge/hand/bauhaus/snake.mjs — a green snake in one smooth rounded S coil: a wedge head at the upper right with an
// ink eye and a red forked tongue, the body tapering to a pointed tail at the lower left.
import { stroke, drop, seg2, dot, poly } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c1', seg2(20.5, 6.25, 22, 6.25, 0.9), seg2(22, 6.25, 23, 5.25, 0.8), seg2(22, 6.25, 23, 7.25, 0.8)],
      ['accent', stroke('M15 5.75H9.5C6.75 5.75 5 7.25 5 9.25S6.75 12.5 9.5 12.5H14.5C17.25 12.5 19 14 19 16.25S17.25 19.75 14.5 19.75H10', 3.25),
        poly([[10.75, 18.1], [10.75, 21.4], [2.5, 19.75]], [0, 0, 1]), drop(16, 6, 3, 21, 6.25, 1.2)],
      ['ink', dot(16.75, 5, 0.85)],
    ]),
  ]
}
