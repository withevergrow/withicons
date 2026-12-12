// forge/hand/plush/peacock-feather.mjs — a long mint feather vane on a curved cream quill, its barbs embroidered off the
// shaft, crowned by a teardrop eye: a sunflower ring round a sky centre with an ink pupil.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const vane = P.fillet(P.unite(P.circle(15.25, 8.75, 5.5), P.lens(5.75, 18.25, 16, 8, 3.1)), 1.5)
  // barbs: short light threads fanning off the shaft in the lower vane
  const barbs = [[[8.5, 15.5], [7.5, 13.25]], [[8.5, 15.5], [10.75, 16.5]], [[10.25, 13.75], [9.5, 11.5]], [[10.25, 13.75], [12.5, 14.5]]]
  const pieces = [
    P.tube('tint', [[3.25, 21], [4.5, 18.75], [7.75, 16.25]], 2, { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c4', vane, { part: 'K', stitch: false }),
    P.thread([[[7.25, 16.75], [12, 12]], ...barbs], { w: 0.8, role: 'edge', op: 0.9, part: 'K' }),
    P.felt('c2', P.drop(15.5, 8.5, 3.75, 11.25, 13, 0.6), { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c3', P.drop(15.75, 8.25, 2.1, 13.5, 10.75, 0.4), { part: 'A', stitch: false, out: 0.4 }),
    P.knot(16, 8, 0.85, 'ink', { part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
