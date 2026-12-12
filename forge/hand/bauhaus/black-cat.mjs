// forge/hand/bauhaus/black-cat.mjs: a sitting black cat in ink, pear body, round head with pointed ears, yellow slit eyes, and a curled tail (wm-a) on the left.
import { circle, ellipse, rr, tri, arc, ellipse as el, seg2, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [
      ['ink', arc(8.5, 16.5, 4.75, 90, 235, 2)],
    ]),
    ...tag('wm-k', [
      ['ink', ellipse(13.5, 16.25, 6, 5.25), rr(7.5, 16.25, 19.5, 21.5, [0, 0, 2, 2]),
        circle(12.5, 8.75, 4.75),
        tri([7.75, 7], [8.5, 1.75], [12, 4.5], 0.9), tri([13, 4.5], [16.5, 1.75], [17.25, 7], 0.9)],
      ['cut', seg2(13.5, 17.5, 13.5, 21.75, 0.6)],
      ['c2', el(10.75, 8.75, 1.15, 1.4), el(14.25, 8.75, 1.15, 1.4)],
      ['shadow', seg2(10.75, 8.1, 10.75, 9.4, 0.5), seg2(14.25, 8.1, 14.25, 9.4, 0.5)],
      ['c1', dot(12.5, 11, 0.55)],
    ]),
  ]
}
