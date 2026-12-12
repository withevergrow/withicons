// forge/hand/plush/tickets-plane.mjs: a sky boarding ticket with round side notches and a cream perforation, and one large
// cream aeroplane silhouette (top view, flying right) on the stub (S).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const ticket = P.cut(P.rr(1.75, 5, 22.25, 19, 2.25), P.circle(1.75, 12, 2.25), P.circle(22.25, 12, 2.25))
  const plane = P.poly([
    [14.5, 12], [12.75, 10.9], [10.75, 10.9], [7.75, 6.25], [6.25, 6.25], [7.75, 10.9], [5, 10.9], [3.9, 9], [2.9, 9],
    [3.6, 12], [2.9, 15], [3.9, 15], [5, 13.1], [7.75, 13.1], [6.25, 17.75], [7.75, 17.75], [10.75, 13.1], [12.75, 13.1],
  ], [1.1, 0.4, 0.3, 0.5, 0.5, 0.3, 0.3, 0.4, 0.4, 0.3, 0.4, 0.4, 0.3, 0.3, 0.5, 0.5, 0.3, 0.4])
  return compose(restoreParts([
    P.felt('c3', P.round(ticket, 0.8), { part: 'K' }),
    P.flat('edge', P.unite(P.circle(17.25, 7.75, 0.6), P.circle(17.25, 10.25, 0.6), P.circle(17.25, 12.75, 0.6), P.circle(17.25, 15.25, 0.6)), { part: 'A', op: 0.95 }),
    P.felt('tint', P.move(plane, 0.75, 0), { part: 'S', stitch: false, out: 0.5 }),
  ], icon), icon)
}
