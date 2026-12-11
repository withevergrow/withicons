// forge/hand/plush/toran.mjs — a door-top garland: a tomato cord swagging between two pegs, five even mint mango leaves
// hanging from it, each tied on under a sunflower marigold knot.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

// the swag: a shallow parabola from (2.5, 4) through (12, 7.5) to (21.5, 4)
const swag = x => 4 + 3.5 * (1 - ((x - 12) / 9.5) ** 2)

export default function render(icon) {
  const P = ctxOf(icon)
  const xs = [3.75, 7.875, 12, 16.125, 20.25]
  const cord = Array.from({ length: 20 }, (_, i) => { const x = 2.5 + 19 * i / 19; return [x, swag(x)] })
  const leaves = P.unite(xs.map(x => P.lens(x, swag(x) + 1, x, swag(x) + 10.25, 1.75)))
  const flowers = P.unite(xs.map(x => P.circle(x, swag(x) + 0.25, 1.55)))
  const pieces = [
    P.felt('c4', leaves, { part: 'A', stitch: false }),
    P.thread(xs.map(x => [[x, swag(x) + 2.5], [x, swag(x) + 8.5]]), { w: 0.8, role: 'edge', op: 0.85, part: 'A' }),
    P.tube('c1', cord, 2, { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c2', flowers, { part: 'A', stitch: false, out: 0.5 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
