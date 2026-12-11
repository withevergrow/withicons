// forge/hand/plush/shoe.mjs: a sneaker facing right, a tomato upper with a raised tongue, a cream toe cap and thick
// cream sole with a seam, a sky heel tab and three light laces across the throat (A).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const upper = P.poly([[2.75, 6.75], [8.25, 6.75], [10, 9.75], [14, 11.75], [19, 13], [21.25, 15], [21.25, 17], [2.75, 17]], [1.2, 1, 1.5, 2, 2.5, 1.5, 0, 0])
  const sole = P.rr(2, 16, 22, 20.25, [1, 1.75, 2.25, 1.25])
  const pieces = [
    P.felt('c1', P.rot(P.rr(7.5, 3.25, 11, 9.5, [1.6, 1.6, 0.5, 0.5]), 22, 9.25, 8.5), { part: 'K', ...SOFT }),
    P.felt('c1', upper, { part: 'K', stitch: false }),
    P.felt('tint', P.clip(P.ellipse(21, 17.75, 4.75, 4.75), upper), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('c3', P.rr(2.75, 6.75, 5, 12.5, [1.2, 0, 0, 1]), { part: 'K', stitch: false, out: 0.4, hi: false }),
    P.felt('tint', sole, { part: 'K', seam: [[[3.5, 18.25], [20.5, 18.25]]] }),
    P.thread([[[9.75, 9.25], [12, 7.75]], [[11.75, 10.75], [13.75, 9.25]], [[14, 11.75], [15.75, 10.5]]], { w: 0.9, role: 'edge', part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
