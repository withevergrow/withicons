// forge/hand/plush/hand-metal.mjs: the rock-on horns in felt: a gold fist with the index and little finger raised, the two middle fingers folded down, the thumb across them and a sky cuff.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const palm = P.rr(6, 10.5, 18.5, 19, [2, 2, 3.25, 3.25])
  const pieces = [
    P.felt('c3', P.rr(7.5, 18, 17, 22.25, 1.5), { part: 'K', stitch: false }),
    P.felt('c2', P.pill(6, 2, 9.25, 13), { part: 'K', stitch: false, out: 0.55 }),
    P.felt('c2', P.pill(15.25, 3.75, 18.5, 13), { part: 'K', stitch: false, out: 0.55 }),
    P.felt('c2', palm, { part: 'K', stitch: false }),
    P.felt('c2', P.rr(9, 9, 12, 13.5, [1.5, 1.5, 1, 1]), { part: 'K', stitch: false, out: 0.55 }),
    P.felt('c2', P.rr(12, 9, 15.25, 13.5, [1.5, 1.5, 1, 1]), { part: 'K', stitch: false, out: 0.55 }),
    P.felt('c2', P.fillet(P.unite(P.pill(5, 12.75, 14.25, 16), P.circle(6.5, 14, 1.9)), 0.5), { part: 'K', stitch: false, out: 0.55 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
