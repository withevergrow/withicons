// forge/hand/plush/thandai.mjs — a tall sky tumbler filled to a level line with cream milk, a tomato straw dipping in
// and leaning out over the rim, and a sprinkle of mint and bubblegum garnish knots on the milk: a cold drink, not a bin.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const glass = P.poly([[5, 5.5], [19, 5.5], [17.25, 21.25], [6.75, 21.25]], [1, 1, 1.75, 1.75])
  const milk = P.clip(P.shrink(glass, 1.3), P.rect(0, 10.25, 24, 24))
  const pieces = [
    P.felt('c3', glass, { part: 'K', stitch: false }),
    P.tube('c1', [[13, 14], [15.5, 4.5], [19.5, 2.5]], 2, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('tint', milk, { part: 'A', stitch: false, out: 0.5 }),
    P.knot(9, 12.5, 0.7, 'c4', { part: 'A' }),
    P.knot(11.5, 13.5, 0.6, 'accent', { part: 'A' }),
    P.knot(15.5, 12.75, 0.65, 'c4', { part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
