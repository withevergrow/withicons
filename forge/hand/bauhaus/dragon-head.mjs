// forge/hand/bauhaus/dragon-head.mjs — dragon head, front on: a big red head with two branched yellow horns, cream eyes under black brows, a yellow snout with nostrils and fangs and two whiskers sweeping up; replaces a busy face with antlers and mane.
import { rr, circle, dot, bar, seg2, stroke, poly, tri } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [
      ['c2', bar([[9, 8], [7.25, 4.25], [4.25, 2.5]], 2.25), seg2(7.5, 4.75, 4, 5.5, 1.75),
        bar([[15, 8], [16.75, 4.25], [19.75, 2.5]], 2.25), seg2(16.5, 4.75, 20, 5.5, 1.75)],
    ]),
    ...tag('wm-k', [
      ['c1', rr(5, 6.5, 19, 20, [6, 6, 4.5, 4.5])],
    ]),
    ...tag('wm-a', [
      ['tint', circle(9.25, 11.5, 2), circle(14.75, 11.5, 2)],
      ['ink', dot(9.5, 11.75, 0.95), dot(14.5, 11.75, 0.95)],
      ['ink', poly([[6.5, 8.5], [11, 9.75], [10.75, 10.75], [6.5, 10]], 0.6), poly([[17.5, 8.5], [13, 9.75], [13.25, 10.75], [17.5, 10]], 0.6)],
      ['c2', rr(7.25, 14.25, 16.75, 19, 2.4)],
      ['ink', dot(10.25, 16, 0.9), dot(13.75, 16, 0.9)],
      ['tint', tri([8.25, 18.5], [10.75, 18.5], [9.5, 22], 0), tri([13.25, 18.5], [15.75, 18.5], [14.5, 22], 0)],
      ['ink', stroke('M7.5 16.5C4.25 16.5 2.25 17.5 2.5 20.25', 1.25), stroke('M16.5 16.5C19.75 16.5 21.75 17.5 21.5 20.25', 1.25)],
    ]),
  ]
}
