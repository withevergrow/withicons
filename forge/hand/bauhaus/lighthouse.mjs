// forge/hand/bauhaus/lighthouse.mjs — a lighthouse: a tapered red tower with two cream bands, an ink gallery, a yellow
// lamp room under an ink dome, two short yellow light rays (wm-s, they flicker) and a blue sea base.
import { poly, rect, half, seg2, pill, clip, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const tower = poly([[9.5, 11], [14.5, 11], [16.25, 20.5], [7.75, 20.5]], [0, 0, 0, 0])
  return [
    ...tag('wm-k', [
      ['c1', tower],
      ['tint', clip(tower, join(rect(5, 13.25, 19, 15), rect(5, 16.75, 19, 18.5)))],
      ['c3', pill(3.5, 19.75, 20.5, 22.25)],
      ['c2', rect(10.25, 6.75, 13.75, 9.75)],
      ['ink', half(12, 6.75, 2.75, 'n'), pill(8, 9.5, 16, 11.25)],
    ]),
    ...tag('wm-s', [
      ['c2', seg2(5.75, 7.25, 2.5, 5.75, 2), seg2(18.25, 7.25, 21.5, 5.75, 2)],
    ]),
  ]
}
