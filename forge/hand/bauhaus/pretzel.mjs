// forge/hand/bauhaus/pretzel.mjs — a solid orange pretzel knot: the classic wide loop with its three holes (two big
// upper lobes and the small lower one where the arms cross) opened as page, cream salt dots on the dough.
import { circle, ellipse, drop, dot, unite } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const body = unite(circle(7, 9.75, 5.25), circle(17, 9.75, 5.25), ellipse(12, 14.5, 9.25, 6.25))
  return [
    ...tag('wm-k', [
      ['c4', body],
      ['cut', drop(6.75, 9.75, 2.6, 11.1, 14, 0.5), drop(17.25, 9.75, 2.6, 12.9, 14, 0.5), drop(12, 17.6, 1.6, 12, 14.4, 0.4)],
      ['tint', dot(4.25, 7, 0.7), dot(9.5, 6.5, 0.7), dot(19.75, 7, 0.7), dot(18.25, 15.75, 0.7), dot(5.75, 15.5, 0.7)],
    ]),
  ]
}
