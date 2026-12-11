// forge/hand/bauhaus/snowman.mjs — snowman: two stacked blue snowballs under a black top hat, a red scarf with a tail, an orange carrot nose and twig arms; replaces a split-colour stick figure.
import { circle, pill, rr, poly, bar, seg2, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [
      ['ink', bar([[7.5, 15.25], [3.25, 12]], 1.5), seg2(4.75, 13.25, 4.25, 10.75, 1.25),
        bar([[16.5, 15.25], [20.75, 12]], 1.5), seg2(19.25, 13.25, 19.75, 10.75, 1.25)],
    ]),
    ...tag('wm-k', [
      ['c3', circle(12, 16.75, 5.25), circle(12, 8.25, 4)],
      ['tint', dot(12, 15.5, 0.85), dot(12, 18.5, 0.85), dot(10.5, 7.25, 0.8), dot(13.5, 7.25, 0.8)],
      ['ink', rr(9.5, 1, 14.5, 4.75, [1, 1, 0, 0]), pill(7.5, 3.75, 16.5, 5.25)],
    ]),
    ...tag('wm-a', [
      ['c1', pill(7.75, 10.75, 16.25, 13), rr(13, 11.5, 15.25, 16, [0, 0, 1.1, 1.1])],
      ['c4', poly([[11.5, 8.25], [16.25, 9.4], [11.5, 10.5]], 0)],
    ]),
  ]
}
