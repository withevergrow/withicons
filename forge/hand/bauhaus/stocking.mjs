// forge/hand/bauhaus/stocking.mjs: a red Christmas stocking hanging from an ink loop: a cream cuff outlined in ink, the toe pointing right, and green heel and toe patches.
import { rr, unite, clip, circle, ring, stroke } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const sock = unite(rr(6, 5, 14, 16, 0), rr(6, 11.5, 20.5, 21, [0, 4.75, 4.75, 4.75]))
  return [
    ...tag('wm-k', [
      ['ink', ring(7.25, 3, 1.9, 0.9)],
      ['c1', sock],
      ['accent', clip(circle(6, 21, 4.5), sock), clip(circle(21, 16.25, 4.5), sock)],
      ['tint', rr(4.5, 3, 15.5, 7.5, 1.25)],
      ['ink', stroke('M5.75 3H14.25A1.25 1.25 0 0 1 15.5 4.25V6.25A1.25 1.25 0 0 1 14.25 7.5H5.75A1.25 1.25 0 0 1 4.5 6.25V4.25A1.25 1.25 0 0 1 5.75 3Z', 1.25)],
    ]),
  ]
}
