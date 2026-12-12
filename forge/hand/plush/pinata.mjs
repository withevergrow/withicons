// forge/hand/plush/pinata.mjs — a chunky stuffed donkey piñata: a fat tomato body and head with two tall ears, stubby
// legs, a sunflower fringe band with a zigzag fringe across the belly, and a short sky rope it hangs from.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.fillet(P.unite(
    P.rr(3.25, 10, 16.75, 17, 2.25),
    P.rr(12.75, 5.25, 16.75, 12, [1.5, 0, 0, 0]),
    P.rr(12.75, 5.25, 21, 9.75, [1.5, 2, 2, 1.25]),
    P.rr(4.5, 15, 7.75, 20.75, [0, 0, 1.25, 1.25]),
    P.rr(12.25, 15, 15.5, 20.75, [0, 0, 1.25, 1.25]),
  ), 0.9)
  const band = P.clip(body, P.rect(2, 12.25, 18, 14.75))
  const zig = []
  for (let x = 3.75; x <= 16.25; x += 1.25) zig.push([x, (Math.round((x - 3.75) / 1.25) % 2) ? 15.5 : 14.75])
  const pieces = [
    P.tube('c3', [[9, 2.25], [9, 10.5]], 1.4, { part: 'A', stitch: false, out: 0.5 }),
    P.tube('c1', [[13.9, 5.75], [13.25, 2]], 1.9, { part: 'K', stitch: false }),
    P.tube('c1', [[16.1, 5.75], [17, 2]], 1.9, { part: 'K', stitch: false }),
    P.felt('c1', body, { part: 'K', stitch: false }),
    P.flat('c2', band, { part: 'A' }),
    P.thread([zig], { w: 0.7, role: 'c2', part: 'A' }),
    P.knot(17.75, 7, 0.7, 'ink', { part: 'K' }),
    P.tube('c1', [[3.75, 11.5], [2.25, 13.5]], 1.3, { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c2', P.circle(2, 14.25, 1), { part: 'K', stitch: false, out: 0.5 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
