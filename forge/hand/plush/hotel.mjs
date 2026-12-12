// forge/hand/plush/hotel.mjs — a tall sky hotel tower with cream windows and a sunflower door, and a tomato bed with a
// cream pillow parked in front of its lower right corner: building plus bed, the hotel sign.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const bed = P.unite(P.rr(12.25, 12, 14.75, 21.25, 1), P.rr(12.25, 16.5, 21.75, 19.75, 1.1), P.rr(19.75, 16.5, 21.75, 21.25, 0.8))
  const wins = P.unite([5.25, 9.25].flatMap(x => [4.75, 8.25, 11.75].map(y => P.rr(x, y, x + 2.25, y + 2, 0.5))), P.rr(13.25, 4.75, 15.5, 6.75, 0.5), P.rr(13.25, 8.25, 15.5, 10.25, 0.5))
  const pieces = [
    P.felt('c3', P.rr(3.25, 2.5, 17.5, 21.25, [2, 2, 0.75, 0.75]), { part: 'K', stitch: false }),
    P.flat('tint', wins, { part: 'K' }),
    P.felt('c2', P.rr(5.75, 15.75, 9.75, 21.25, [1.6, 1.6, 0, 0]), { part: 'K', stitch: false, out: 0.5 }),
    P.moat(bed, 1),
    P.felt('c1', bed, { part: 'A', stitch: false }),
    P.felt('tint', P.pill(15.5, 13.5, 20.25, 16), { part: 'A', stitch: false, out: 0.5 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
