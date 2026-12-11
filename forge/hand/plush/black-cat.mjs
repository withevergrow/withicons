// forge/hand/plush/black-cat.mjs: a dark felt black cat sitting front-on: round head with two pointed ears (bubblegum
// insides), a stitched bell body, big sunflower eyes with slit pupils, and a curled tail on the left (the A part).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const head = P.fillet(P.unite(
    P.ellipse(13.5, 8.25, 4.75, 4.1),
    P.poly([[9.25, 7.5], [9.5, 2], [13, 4.75]], [0.3, 0.6, 0.3]),
    P.poly([[17.75, 7.5], [17.5, 2], [14, 4.75]], [0.3, 0.6, 0.3]),
  ), 0.6)
  const body = P.round(P.path('M13.5 10 C10.4 10 8.5 14.5 8.5 18.5 C8.5 20.4 9.4 21.5 11 21.5 H16 C17.6 21.5 18.5 20.4 18.5 18.5 C18.5 14.5 16.6 10 13.5 10 Z'), 0.6)
  const pieces = [
    P.tube('ink', P.linesOf('M10 20.75 C6 21 3.25 19.5 3.25 16 C3.25 13.5 5 12.5 6.5 13.25')[0], 2.1, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('ink', body, { part: 'K' }),
    P.felt('ink', head, { part: 'K', stitch: false }),
    P.flat('accent', P.unite(P.poly([[10.4, 6.6], [10.5, 3.9], [12.1, 5.2]], 0.3), P.poly([[16.6, 6.6], [16.5, 3.9], [14.9, 5.2]], 0.3)), { part: 'K', op: 0.9 }),
    P.felt('c2', P.ellipse(11.5, 8.5, 1.35, 1.25), { part: 'K', stitch: false, out: 0.3, shade: false }),
    P.felt('c2', P.ellipse(15.5, 8.5, 1.35, 1.25), { part: 'K', stitch: false, out: 0.3, shade: false }),
    P.flat('ink', P.unite(P.ellipse(11.5, 8.5, 0.35, 1), P.ellipse(15.5, 8.5, 0.35, 1)), { part: 'K' }),
    P.flat('accent', P.poly([[12.9, 10.3], [14.1, 10.3], [13.5, 11.1]], 0.2), { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
