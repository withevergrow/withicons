// forge/hand/plush/rat.mjs: a side-on felt rat facing right: oval body, pointed snout with a pink nose, a round pink-lined ear, a knot eye, two little feet and a long thin tail curling out behind.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const tail = P.linesOf('M5.5 17.75 C3.25 18.5 1.5 17.25 1.75 15 C2 13 3.5 12.5 4.25 11.25')[0]
  const pieces = [
    P.tube('accent', tail, 1.1, { part: 'K', stitch: false, out: 0.45 }),
    P.felt('accent', P.pill(7.75, 18.75, 10.75, 21), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('accent', P.pill(13.25, 18.75, 16.25, 21), { part: 'K', stitch: false, out: 0.45 }),
    P.felt('c3', P.ellipse(10.75, 15, 6.25, 4.75), { part: 'K', stitch: false }),
    P.felt('c3', P.circle(14.25, 8.5, 2.6), { part: 'K', stitch: false, hi: false }),
    P.flat('accent', P.circle(14.1, 8.6, 1.35), { part: 'K' }),
    P.felt('c3', P.drop(15.5, 13, 3.6, 22.25, 15.75, 0.7), { part: 'K', stitch: false }),
    P.knot(16.9, 12, 0.75, 'ink', { part: 'K' }),
    P.knot(21.75, 15.5, 0.75, 'accent', { part: 'K' }),
    P.thread([[[19, 15.6], [20.4, 17.4]]], { w: 0.45, role: 'ink', op: 0.4, part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
