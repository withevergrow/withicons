// forge/hand/plush/armchair.mjs: a front-view stuffed armchair: a tall rounded tomato back,
// a sunflower seat cushion, two fat rolled arms sewn to the base, and two short sky feet.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const pieces = [
    P.tube('c3', [[6.75, 18.75], [6.75, 21.25]], 2, { part: 'K', ...SOFT }),
    P.tube('c3', [[17.25, 18.75], [17.25, 21.25]], 2, { part: 'K', ...SOFT }),
    P.felt('c1', P.rr(5.75, 2.5, 18.25, 14, [5, 5, 1, 1]), { part: 'K' }),
    P.felt('c2', P.pill(6.25, 11.75, 17.75, 15.75), { part: 'K', stitch: false }),
    P.felt('c1', P.fillet(P.unite(P.rr(2.25, 9.25, 7.25, 19.25, 2.5), P.rr(16.75, 9.25, 21.75, 19.25, 2.5), P.rr(5, 15, 19, 19.25, 1)), 0.7), { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
