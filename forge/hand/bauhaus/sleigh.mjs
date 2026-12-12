// forge/hand/bauhaus/sleigh.mjs — sleigh in profile: a red body with a tall rounded back and a scrolled front curl, a yellow side stripe, on a black runner that curves up at the front; replaces a blue sofa-like blob.
import { rr, circle, unite, cut, pill, seg2, stroke } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const body = unite(rr(3.5, 4, 8.75, 16.5, [2.6, 2.6, 0, 2]), rr(3.5, 11, 18, 16.5, [0, 0, 3, 2]), circle(17.25, 10.5, 3.25))
  return [
    ...tag('wm-k', [
      ['ink', seg2(7, 16, 7, 19.5, 1.75), seg2(14.5, 16, 14.5, 19.5, 1.75), stroke('M3 20H17.75A3 3 0 0 0 20.75 17', 1.75)],
      ['c1', body],
      ['c2', circle(17.25, 10.5, 1.35), pill(5.5, 13, 15, 14.75)],
    ]),
  ]
}
