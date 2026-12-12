// forge/hand/plush/cloud-lock.mjs: a puffy sky felt cloud with a padlock badge sewn under its middle: cream shackle looping up into the cloud, sunflower body and an ink keyhole.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.rr(7.75, 14.25, 16.25, 21.75, 1.75)
  const shackle = P.arcPts(12, 14.25, 2.5, 180, 360)
  const hole = P.unite(P.circle(12, 17.25, 0.95), P.rr(11.6, 17.4, 12.4, 19.6, 0.35))
  const pieces = [
    P.felt('c3', P.cloud(12, 9, 1), { part: 'K' }),
    P.moat(P.unite(body, P.bar(shackle, 1.7)), 1),
    P.tube('tint', [[9.5, 15.25], ...shackle, [14.5, 15.25]], 1.6, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c2', body, { part: 'S', stitch: false }),
    P.flat('ink', hole, { part: 'S' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
