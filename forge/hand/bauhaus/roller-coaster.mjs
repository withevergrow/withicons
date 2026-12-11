// forge/hand/bauhaus/roller-coaster.mjs — a roller coaster: a bold ink track climbing to a crest, dropping into a full
// loop and running out, three ink support posts, and one red cart with blue wheels riding the crest (wm-s, it rolls).
import { circle, rr, seg2, stroke } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [...tag('wm-k', [
    ['ink', stroke('M1.5 16C2.5 10.5 4 7.25 6.25 7.25C9 7.25 9.75 18.5 13.5 18.5H17.5', 2)],
    ['ink', stroke('M17.5 18.5A4.25 4.25 0 1 0 17.5 10A4.25 4.25 0 1 0 17.5 18.5H22.5', 2)],
    ['ink', seg2(3, 11.5, 3, 21.5, 1.75), seg2(9, 12.5, 9, 21.5, 1.75), seg2(17.5, 19.5, 17.5, 21.5, 1.75)],
  ]), ...tag('wm-s', [
    ['c1', rr(2.75, 2.5, 9.75, 5.75, [1.5, 1.5, 0.9, 0.9])],
    ['c3', circle(4.5, 6, 1.1), circle(8, 6, 1.1)],
  ])]
}
