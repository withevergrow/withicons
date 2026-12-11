// forge/hand/plush/vacuum.mjs: an upright vacuum cleaner leaning back, a chunky tomato body with a cream dust window on a
// wide sky floor head with a sunflower wheel, and a long sky wand ending in a tomato grip (A, it wiggles as you push).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const lean = f => P.rot(f, 18, 10, 17)
  const pieces = [
    P.tube('c3', [[12.25, 8.5], [15.75, 3.5]], 2.4, { part: 'A', stitch: false }),
    P.felt('c1', P.rot(P.pill(13.5, 1.25, 20.5, 4), -20, 17, 2.6), { part: 'A', ...SOFT }),
    P.felt('c3', P.rr(2.5, 17, 16.5, 21.25, [2.5, 2, 1.5, 1.5]), { part: 'K', seam: [[[4.5, 19], [14.5, 19]]] }),
    P.felt('c1', lean(P.rr(6.5, 6.5, 13.5, 18.5, [3.5, 3.5, 1.5, 1.5])), { part: 'K', stitch: false }),
    P.felt('tint', lean(P.rr(8, 9.5, 12, 14, 1.4)), { part: 'K', stitch: false, out: 0.45 }),
    ...P.button(17.25, 19, 2.2, 'c2', { part: 'K', n: 2 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
