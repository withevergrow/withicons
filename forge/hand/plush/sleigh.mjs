// forge/hand/plush/sleigh.mjs: Santa's sleigh side-on: a tomato seat body with a high rounded back and a curled-up front,
// a mint gift box with a sunflower ribbon sitting in it, and a sunflower runner on two struts that curls up at the front.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.fillet(P.unite(
    P.rr(3, 5.5, 8.5, 16.5, [2.6, 2.6, 0, 2]),
    P.rr(3, 11, 17.25, 16.5, [0, 0, 3, 2]),
    P.circle(17.25, 11.25, 2.3),
  ), 0.9)
  const soft = { part: 'A', stitch: false, out: 0.5 }
  return compose(restoreParts([
    P.felt('c4', P.rr(9.25, 5, 16, 11.5, 1.2), { part: 'K', stitch: false }),
    P.felt('c2', P.rr(11.9, 5, 13.35, 11.5, 0.3), { part: 'K', stitch: false, shade: false, hi: false, out: 0.4 }),
    P.felt('c2', P.fillet(P.unite(P.rot(P.ellipse(11.2, 3.9, 1.6, 1), 20, 11.2, 3.9), P.rot(P.ellipse(14.05, 3.9, 1.6, 1), -20, 14.05, 3.9)), 0.4), { part: 'K', stitch: false, out: 0.45 }),
    P.tube('c2', [[6.5, 16], [6.5, 19.5]], 1.7, soft),
    P.tube('c2', [[14, 16], [14, 19.5]], 1.7, soft),
    P.tube('c2', P.linesOf('M2.5 20 H18 C20.25 20 21.5 18.75 21.5 17.25 C21.5 16 20.5 15.25 19.5 15.75')[0], 2, soft),
    P.felt('c1', body, { part: 'K' }),
  ], icon), icon)
}
