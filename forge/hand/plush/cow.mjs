// forge/hand/plush/cow.mjs: a front-view cow face, a cream head with ink patches, a big bubblegum muzzle with two
// nostrils, knot eyes, small sunflower horns on top and cream ears with pink lining sticking out at the sides.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const ear = (s) => P.fillet(P.unite(P.ellipse(12 + s * 7.75, 9.5, 3, 1.7)), 0.2)
  const pieces = [
    P.tube('c2', [[8.75, 5.5], [7.25, 4], [7, 2.25]], 1.9, { part: 'K', stitch: false, out: 0.45 }),
    P.tube('c2', [[15.25, 5.5], [16.75, 4], [17, 2.25]], 1.9, { part: 'K', stitch: false, out: 0.45 }),
    P.felt('tint', P.rot(ear(-1), -18, 4.25, 9.5), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('tint', P.rot(ear(1), 18, 19.75, 9.5), { part: 'K', stitch: false, out: 0.5 }),
    P.flat('accent', P.rot(P.ellipse(3.9, 9.6, 1.6, 0.75), -18, 4.25, 9.5), { part: 'K' }),
    P.flat('accent', P.rot(P.ellipse(20.1, 9.6, 1.6, 0.75), 18, 19.75, 9.5), { part: 'K' }),
    P.felt('tint', P.fillet(P.unite(P.ellipse(12, 10.5, 5.75, 5.75), P.rr(7.25, 10, 16.75, 16, 2)), 0.6), { part: 'K' }),
    P.flat('ink', P.clip(P.fillet(P.unite(P.circle(15.5, 6.5, 2.3), P.circle(17.25, 8.75, 1.4)), 0.5), P.shrink(P.ellipse(12, 10.5, 5.75, 5.75), 0.35)), { part: 'K', op: 0.85 }),
    P.flat('ink', P.circle(8, 13, 1.1), { part: 'K', op: 0.85 }),
    P.knot(9.5, 10.25, 0.85, 'ink', { part: 'K' }),
    P.knot(14.5, 10.25, 0.85, 'ink', { part: 'K' }),
    P.felt('accent', P.ellipse(12, 16.75, 5.5, 3.75), { part: 'K', stitch: false }),
    P.flat('ink', P.ellipse(10, 16.75, 0.8, 1.05), { part: 'K', op: 0.8 }),
    P.flat('ink', P.ellipse(14, 16.75, 0.8, 1.05), { part: 'K', op: 0.8 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
