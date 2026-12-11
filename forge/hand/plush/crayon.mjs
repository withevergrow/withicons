// forge/hand/plush/crayon.mjs: a long crayon on the diagonal: a tomato wax stick with a flat base, a cream paper
// wrapper band with two tomato stripes, and a pointed wax tip at the bottom-left.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const r = f => P.rot(f, 45, 12, 12)
  const rp = ([x, y]) => { const c = Math.SQRT1_2, u = x - 12, v = y - 12; return [12 + u * c - v * c, 12 + u * c + v * c] }
  const tip = P.poly([[9.6, 16.75], [14.4, 16.75], [12.9, 21.75], [11.1, 21.75]], [0.3, 0.3, 0.7, 0.7])
  const pieces = [
    P.felt('c1', r(tip), { part: 'A', stitch: false }),
    P.felt('c1', r(P.rr(9.25, 1.75, 14.75, 17.25, [1, 1, 0.6, 0.6])), { part: 'K', stitch: false }),
    P.felt('tint', r(P.rect(9.25, 5.5, 14.75, 14.25)), { part: 'K', stitch: false, out: 0.5 }),
    P.thread([[rp([9.75, 7.25]), rp([14.25, 7.25])], [rp([9.75, 12.5]), rp([14.25, 12.5])]], { w: 0.9, role: 'c1', part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
