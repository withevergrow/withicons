// forge/hand/plush/squirrel.mjs: a felt squirrel sitting up facing left: a big curled sunflower tail standing behind on the right, a small tomato body and round head with a pointed ear and knot eye, holding an acorn in its paws.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const TAIL = 'M12.5 21.25 C19.5 21.75 23 17 22.5 11.5 C22 6.75 19.75 2.25 15.5 2.25 C12.5 2.25 11.25 5 12.75 7 C13.75 8.25 15 8.5 14.75 11 C14.5 13.5 12 15.5 12.5 21.25 Z'

export default function render(icon) {
  const P = ctxOf(icon)
  const head = P.fillet(P.unite(P.circle(8.75, 9, 3.5), P.poly([[8.5, 6.5], [9.75, 2.25], [11.5, 6.5]], [0.3, 0.5, 0.3]), P.drop(8, 9.75, 2.6, 4.25, 10.5, 0.8)), 0.5)
  const pieces = [
    P.felt('c2', P.round(P.path(TAIL), 0.9), { part: 'K' }),
    P.thread([[[15.25, 4.75], [17.25, 4.5], [19, 6.25], [19.75, 9.5]]], { w: 0.6, role: 'ink', op: 0.35, part: 'K' }),
    P.felt('c1', P.ellipse(10.75, 16.25, 4.25, 5), { part: 'K', stitch: false }),
    P.flat('tint', P.ellipse(9.5, 16.75, 2.1, 3.4), { part: 'K', op: 0.8 }),
    P.felt('c1', P.pill(9.5, 19.5, 14.75, 21.75), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('c1', head, { part: 'K', stitch: false }),
    P.flat('accent', P.poly([[9.4, 6.3], [9.9, 4.1], [10.8, 6.3]], 0.2), { part: 'K', op: 0.9 }),
    P.knot(7.75, 8.5, 0.75, 'ink', { part: 'K' }),
    P.knot(4.5, 10.4, 0.55, 'ink', { part: 'K' }),
    P.felt('c2', P.ellipse(6, 15.75, 1.8, 2.1), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('c4', P.rr(3.75, 12.75, 8.25, 14.75, [1.6, 1.6, 0.6, 0.6]), { part: 'K', stitch: false, out: 0.45, hi: false }),
    P.thread([[[6, 12.75], [6.4, 11.6]]], { w: 0.7, role: 'ink', part: 'K' }),
    P.felt('c1', P.pill(7, 14, 9.75, 16.25), { part: 'K', stitch: false, out: 0.45 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
