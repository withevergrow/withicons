// forge/hand/plush/cable.mjs: one fat sky cord in a single S-curve with a tomato plug at each end (cream prongs
// pointing out), no loops, so it reads as a cable at 16px.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const cord = P.linesOf('M6 9 C6 16.5 18 7.5 18 15')[0]
  const plug = (x0, y0, x1, y1, r) => P.felt('c1', P.rr(x0, y0, x1, y1, r), { part: 'A', stitch: false })
  const prong = (x, ya, yb) => P.tube('tint', [[x, ya], [x, yb]], 1.3, { part: 'A', ...SOFT })
  const pieces = [
    prong(4.75, 1.75, 4), prong(7.25, 1.75, 4),
    prong(16.75, 20, 22.25), prong(19.25, 20, 22.25),
    P.tube('c3', cord, 2.6, { part: 'K' }),
    plug(3, 3.75, 9, 9.5, [1.2, 1.2, 2.4, 2.4]),
    plug(15, 14.5, 21, 20.25, [2.4, 2.4, 1.2, 1.2]),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
