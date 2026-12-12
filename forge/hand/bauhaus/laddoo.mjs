// forge/hand/bauhaus/laddoo.mjs: a round orange laddoo ball speckled with yellow boondi grains and a cream highlight arc, on a small blue plate.
import { circle, arc, dot, pill } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c4', circle(12, 11, 7.5)],
      ['c2', dot(13.5, 8.25, 0.8), dot(16.25, 10.5, 0.8), dot(10.25, 12.75, 0.8), dot(14, 14.75, 0.8), dot(8, 15.25, 0.7), dot(17, 14.25, 0.7), dot(11.75, 16.75, 0.7)],
      ['tint', arc(12, 11, 5.25, 195, 250, 1.5)],
      ['c3', pill(3, 18, 21, 21.5)],
    ]),
  ]
}
