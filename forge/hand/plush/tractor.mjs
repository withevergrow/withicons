// forge/hand/plush/tractor.mjs: a tomato farm tractor facing right: a boxy cab with a cream window, a long hood with a sky
// chimney, a big sunflower rear wheel and a small front wheel, both with ink hubs.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  return compose(restoreParts([
    P.tube('c3', [[16, 9.5], [16, 4.5]], 1.9, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c1', P.fillet(P.unite(P.rr(3, 2.75, 11.75, 14.5, [1.5, 1.5, 0.5, 1.5]), P.rr(10, 9, 21.5, 16.25, [0.75, 1.75, 1.5, 0.5])), 0.8), { part: 'K' }),
    P.felt('tint', P.rr(5, 4.75, 9.75, 9.25, [0.9, 0.9, 0.6, 0.6]), { part: 'A', stitch: false, out: 0.4, shade: false }),
    P.felt('c2', P.circle(7.25, 16.5, 5.25), { part: 'K', stitch: false }),
    P.flat('shadow', P.ring(7.25, 16.5, 4.1, 3.6), { part: 'K', op: 0.22 }),
    P.knot(7.25, 16.5, 1.35, 'ink', { part: 'K' }),
    P.felt('c2', P.circle(18.5, 18.75, 2.75), { part: 'K', stitch: false }),
    P.knot(18.5, 18.75, 0.85, 'ink', { part: 'K' }),
  ], icon), icon)
}
