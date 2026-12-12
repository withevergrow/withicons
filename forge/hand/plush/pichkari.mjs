// forge/hand/plush/pichkari.mjs — a Holi water gun drawn as a stuffed syringe pointing up-right: a tomato barrel with
// light measure stitches, a sunflower plunger rod and T handle at the back, a sunflower nozzle, and a spray of sky,
// mint and bubblegum colour drops flying from the tip.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const A = -35, CX = 11, CY = 13.5
const c = Math.cos(A * Math.PI / 180), s = Math.sin(A * Math.PI / 180)
const R = (x, y) => [CX + (x - CX) * c - (y - CY) * s, CY + (x - CX) * s + (y - CY) * c].map(v => Math.round(v * 100) / 100)

export default function render(icon) {
  const P = ctxOf(icon)
  const turn = f => P.rot(f, A, CX, CY)
  // built level along y = 13.5, then turned
  const rod = P.unite(P.rr(0.75, 13.5 - 3.75, 3.25, 13.5 + 3.75, 1.1), P.seg(2, 13.5, 6.5, 13.5, 2))
  const barrel = P.rr(5.75, 13.5 - 3.5, 16.25, 13.5 + 3.5, 1.75)
  const nozzle = P.poly([[15.5, 13.5 - 2], [20.25, 13.5 - 0.75], [20.25, 13.5 + 0.75], [15.5, 13.5 + 2]], [0.4, 0.5, 0.5, 0.4])
  const marks = [8.75, 11, 13.25].map(x => [R(x, 13.5 - 3.5 + 1.25), R(x, 13.5 - 0.5)])
  const drop = (x, y, r) => P.circle(...R(x, y), r)
  const pieces = [
    P.felt('c2', turn(rod), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c2', turn(nozzle), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c1', turn(barrel), { part: 'K', stitch: false }),
    P.thread(marks, { w: 0.9, role: 'edge', op: 0.95, part: 'K' }),
    P.felt('c3', drop(22, 10.5, 1.45), { part: 'S', stitch: false, out: 0.45 }),
    P.felt('c4', drop(22.25, 15.25, 1.3), { part: 'S', stitch: false, out: 0.45 }),
    P.felt('accent', drop(24, 12.75, 1.2), { part: 'S', stitch: false, out: 0.45 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
