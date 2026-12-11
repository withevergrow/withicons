// forge/hand/plush/fishing-rod.mjs — a stuffed fishing rod: a sky rod bending from a tomato grip to its tip, a fat
// sunflower reel button at the grip, and a line dropping from the tip to a tomato-and-cream bobber and a small hook.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

// sample the rod's bend: a cubic from the grip (bottom-left) to the tip (top-right)
function bez(p0, p1, p2, p3, n = 18) {
  const out = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t
    out.push([0, 1].map(k => +(u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]).toFixed(3)))
  }
  return out
}

export default function render(icon) {
  const P = ctxOf(icon)
  const rod = bez([5.5, 17.5], [9, 11], [13.5, 5], [19.5, 3.75])
  const pieces = [
    P.tube('c3', rod, 2, { part: 'K', stitch: false, out: 0.5 }),
    P.tube('c1', [[3, 21], [6.5, 16.25]], 2.7, { part: 'K', stitch: false }),
    P.felt('c2', P.circle(8.75, 18.25, 2.4), { part: 'K', stitch: false }),
    P.knot(8.75, 18.25, 0.8, 'ink', { part: 'K' }),
    P.tube('tint', [[19.75, 4.75], [19.75, 16.5]], 0.5, { part: 'A', stitch: false, out: 0.35, shade: false, hi: false, ground: false }),
    P.tube('c3', [[19.75, 16], ...P.arcPts(18.25, 18.5, 1.5, 0, 160, 10)], 1.05, { part: 'A', stitch: false, out: 0.4 }),
    P.felt('tint', P.ellipse(19.75, 13.25, 1.75, 2.1), { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c1', P.clip(P.ellipse(19.75, 13.25, 1.75, 2.1), P.rect(17, 10, 22.5, 13.25)), { part: 'A', stitch: false, line: false, shade: false }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
