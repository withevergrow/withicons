// forge/hand/plush/air-vent.mjs: a sky wall vent with three cream louvres and a sunflower power knot, and a
// mint wind line and a curl blowing out underneath (the A part that drops).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const louvre = y => P.tube('tint', [[6, y], [18, y]], 1.3, { part: 'K', ...SOFT })
  const pieces = [
    P.felt('c3', P.rr(2.25, 2.75, 21.75, 12.5, 3), { part: 'K' }),
    louvre(6), louvre(9),
    P.knot(18.6, 5.9, 0.7, 'c2', { part: 'K' }),
    P.tube('c4', [[3.25, 16.25], [12.5, 16.25]], 1.8, { part: 'A', stitch: false, out: 0.5 }),
    P.tube('c4', P.linesOf('M6 20.25 H16.75 C18.9 20.25 19.4 17.1 17.25 16.6')[0], 1.8, { part: 'A', stitch: false, out: 0.5 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
