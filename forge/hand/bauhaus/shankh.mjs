// forge/hand/bauhaus/shankh.mjs: a conch, a yellow shell body tapering to a pointed spire at the upper right cut into three curved whorls, and a flared red lip with a cream interior on its left flank (wm-a).
import { circle, tri, arc, lens } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c2', circle(11, 14.25, 6.75), tri([5.75, 10], [21.5, 2.5], [15, 19], 0.9)],
      ['cut', arc(11, 14.25, 6, -95, 5, 0.85, false), arc(11, 14.25, 8.75, -72, -18, 0.85, false), arc(11, 14.25, 11.25, -58, -32, 0.85, false)],
    ]),
    ...tag('wm-a', [
      ['c1', lens(2.25, 8, 9.5, 22, 3.75, 1)],
      ['tint', lens(4.25, 11, 8.75, 19.25, 1.5, 0.25)],
    ]),
  ]
}
