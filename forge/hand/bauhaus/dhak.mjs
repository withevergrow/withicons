// forge/hand/bauhaus/dhak.mjs — dhak: a red barrel drum lying on its side, yellow skins at both ends, one cream zigzag
// lacing round its belly and two ink sticks crossed above it; replaces a blue barrel crossed by busy ink zigzags.
import { rr, ellipse, stroke, seg2, circle } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['ink', seg2(6.5, 2.75, 15.5, 9.25, 1.75), seg2(17.5, 2.75, 8.5, 9.25, 1.75)],
      ['c1', rr(4, 11, 20, 21.5, [4, 4, 4, 4])],
      ['c2', ellipse(4.75, 16.25, 2, 5.25), ellipse(19.25, 16.25, 2, 5.25)],
    ]),
    ...tag('wm-a', [
      ['tint', stroke('M7.25 13L9 19.5L10.75 13L12.5 19.5L14.25 13L16 19.5L17.25 14.75', 1.25)],
    ]),
    ...tag('wm-k', [['ink', circle(6.25, 2.5, 1.25), circle(17.75, 2.5, 1.25)]]),
  ]
}
