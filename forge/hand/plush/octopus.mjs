// forge/hand/plush/octopus.mjs: a tomato octopus toy: a round mantle with knot eyes, a smile and pink cheeks, and four
// tapered tentacles in the same felt curling up at the tips, dotted with cream suckers.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

// a tapered tube: circles of shrinking radius along a cubic bezier
function taper(P, p0, p1, p2, p3, r0, r1) {
  const cs = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, u = 1 - t
    const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0]
    const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
    cs.push(P.circle(x, y, r0 + (r1 - r0) * t))
  }
  return P.unite(cs)
}

export default function render(icon) {
  const P = ctxOf(icon)
  const legs = P.unite(
    taper(P, [7.5, 12], [5, 16], [1.5, 17.5], [3.75, 20.5], 1.7, 0.75),
    taper(P, [10.25, 13], [9.75, 17], [7, 19], [9, 21.25], 1.6, 0.7),
    taper(P, [13.75, 13], [14.25, 17], [17, 19], [15, 21.25], 1.6, 0.7),
    taper(P, [16.5, 12], [19, 16], [22.5, 17.5], [20.25, 20.5], 1.7, 0.75),
  )
  const head = P.fillet(P.unite(P.circle(12, 8.75, 6.5), P.ellipse(12, 12, 6, 3)), 1)
  return compose(restoreParts([
    P.felt('c1', P.round(legs, 0.3), { part: 'A', stitch: false }),
    P.flat('tint', P.unite(P.circle(4.5, 17.2, 0.55), P.circle(9, 17.75, 0.55), P.circle(15, 17.75, 0.55), P.circle(19.5, 17.2, 0.55)), { part: 'A', op: 0.9 }),
    P.felt('c1', head, { part: 'K' }),
    P.flat('accent', P.unite(P.ellipse(8.25, 11.25, 1.1, 0.75), P.ellipse(15.75, 11.25, 1.1, 0.75)), { part: 'K', op: 0.9 }),
    ...P.smile(12, 10.75, 3.4, { eye: 0.85, part: 'K' }),
  ], icon), icon)
}
