// forge/hand/plush/shankh.mjs: a shankh (conch): a cream shell body tapering to a pointed siphon on the right, a stacked
// spire with a spiral whorl embroidered on the left, and an open bubblegum mouth lip with ridge stitches along the underside.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.fillet(P.unite(P.drop(10, 11.5, 6.6, 21.5, 16.5, 0.9), P.drop(6, 9.5, 3.2, 2.25, 6.25, 0.7)), 1)
  const mouth = P.clip(P.lens(7.5, 15.25, 20, 15.25, 2.6), P.grow(body, -0.4))
  const spiral = Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = -200 + t * 560, r = 0.4 + t * 3.6; return P.pt(7.6, 10.4, r, a) })
  return compose(restoreParts([
    P.felt('tint', body, { part: 'K', stitch: false }),
    P.thread(spiral, { w: 1.05, role: 'ink', op: 0.75, part: 'K' }),
    P.felt('accent', mouth, { part: 'A', stitch: false, out: 0.5 }),
    P.thread([[[10.5, 14.4], [11, 16.6]], [[13.25, 14.1], [13.6, 16.6]], [[16, 14.2], [16.1, 16.3]]], { w: 0.9, role: 'ink', op: 0.55, part: 'A' }),
  ], icon), icon)
}
