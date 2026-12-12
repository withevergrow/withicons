// forge/hand/plush/stocking.mjs: a Christmas stocking: an L-shaped tomato sock with a mint heel and toe patch, a fluffy
// cream cuff of round bumps, a sunflower hanging loop and a little sunflower star sewn on the leg.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const sock = P.fillet(P.unite(P.rr(6.5, 6, 14.5, 17, [0, 0, 0, 2]), P.rr(6.5, 13, 21, 21.5, [3, 4.25, 4.25, 4.25])), 1.4)
  const cuff = P.fillet(P.unite(P.rr(5.5, 3.25, 15.5, 8.25, 1.5), ...[5.9, 8.4, 10.5, 12.6, 15.1].map(x => P.circle(x, 5.75, 1.9))), 0.6)
  return compose(restoreParts([
    P.tube('c2', [[7.25, 4.5], [6.75, 1.75], [9.25, 1.75], [9, 4]], 1.4, { part: 'K', stitch: false, out: 0.45 }),
    P.felt('c1', sock, { part: 'K' }),
    P.felt('c4', P.clip(sock, P.circle(6.5, 21.5, 4.6)), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('c4', P.clip(sock, P.circle(21.25, 17.25, 3.6)), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('c2', P.star(10.5, 12.25, 2.3, 1.05, 5, 0.5), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('tint', cuff, { part: 'K', stitch: false }),
  ], icon), icon)
}
