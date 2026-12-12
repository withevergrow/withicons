// forge/hand/bauhaus/face-mask.mjs: a blue surgical mask, a rounded rectangle with three cream pleat bars, and ink ear loops curving out on both sides.
import { rr, arc, seg2 } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', arc(6.5, 12, 3.75, 95, 265, 1.75), arc(17.5, 12, 3.75, -85, 85, 1.75)],
      ['c3', rr(5.5, 6, 18.5, 18, 3.5)],
      ['tint', seg2(8.5, 9.5, 15.5, 9.5, 1.25), seg2(8, 12, 16, 12, 1.25), seg2(8.5, 14.5, 15.5, 14.5, 1.25)],
    ]),
  ]
}
