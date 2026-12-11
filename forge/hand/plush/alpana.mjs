// forge/hand/plush/alpana.mjs — one bold floor-painting rosette: eight tomato petals round a sunflower button centre,
// inside a single sky ring; heavy, round shapes that hold up at 24px.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const petals = P.around(P.lens(12, 9.75, 12, 4.5, 1.45), 8, 12, 12)
  const pieces = [
    P.tube('c3', P.arcPts(12, 12, 8.75, 0, 360, 6), 2.2, { part: 'K', stitch: false, closed: false }),
    P.felt('c1', petals, { part: 'A', stitch: false }),
    ...P.button(12, 12, 2.9, 'c2', { part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
