// forge/hand/plush/bat.mjs: a front-view felt bat: sky wings spread wide with scalloped trailing edges, a round
// head with two pointed ears on a little body, glowing sunflower eyes and two cream fangs.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

const WING = 'M10.5 9.75 C7.75 7.6 4.5 6.4 1.25 6.75 C2.5 8.75 2.6 11.25 1.75 13.75 C3.6 12.6 5.6 13 6.1 14.9 C7.5 13.9 9.2 14.3 10 16.25 Z'

export default function render(icon) {
  const P = ctxOf(icon)
  const wing = P.round(P.path(WING), 0.5)
  const head = P.fillet(P.unite(
    P.circle(12, 10.25, 3.6),
    P.poly([[8.75, 9.25], [8.9, 3.75], [11.25, 7]], [0.3, 0.5, 0.3]),
    P.poly([[15.25, 9.25], [15.1, 3.75], [12.75, 7]], [0.3, 0.5, 0.3]),
    P.ellipse(12, 15, 2.9, 4.25),
  ), 0.6)
  const pieces = [
    P.felt('c3', P.unite(wing, P.flipX(wing)), { part: 'A' }),
    P.felt('c3', head, { part: 'K' }),
    P.knot(10.5, 10.2, 0.85, 'c2', { part: 'K' }), P.knot(13.5, 10.2, 0.85, 'c2', { part: 'K' }),
    P.knot(10.65, 10.25, 0.35, 'ink', { part: 'K' }), P.knot(13.35, 10.25, 0.35, 'ink', { part: 'K' }),
    P.flat('tint', P.unite(P.poly([[10.9, 12.4], [11.7, 12.4], [11.3, 13.6]], 0.15), P.poly([[12.3, 12.4], [13.1, 12.4], [12.7, 13.6]], 0.15)), { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
