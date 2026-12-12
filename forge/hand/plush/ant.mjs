// forge/hand/plush/ant.mjs: a side-on felt ant walking right: three stuffed segments touching (round abdomen, small thorax, round head), six short thread legs (the far three paler) and two bent antennae on the head (the A part).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const near = [[[11, 14], [8.5, 17], [7.5, 20.25]], [[11.75, 14.25], [11.75, 17.5], [10.75, 20.5]], [[12.5, 14], [15, 17], [16.25, 20.25]]]
  const far = near.map(L => L.map(([x, y]) => [x + 1.4, y - 0.4]))
  const pieces = [
    P.thread([[[16.5, 8.75], [17, 5.5], [19.5, 4]], [[17.75, 9.25], [19.5, 6.75], [22, 6.5]]], { w: 0.75, role: 'ink', part: 'A' }),
    P.knot(19.5, 4, 0.75, 'ink', { part: 'A' }), P.knot(22, 6.5, 0.75, 'ink', { part: 'A' }),
    P.thread(far, { w: 1.05, role: 'ink', op: 0.45, part: 'K' }),
    P.felt('c1', P.ellipse(6, 13.5, 4.25, 3.5), { part: 'K' }),
    P.felt('c1', P.ellipse(11.75, 13, 2.25, 1.6), { part: 'K', stitch: false, out: 0.5 }),
    P.thread(near, { w: 1.2, role: 'ink', part: 'K' }),
    P.felt('c1', P.circle(16.75, 11.75, 2.9), { part: 'K', stitch: false }),
    P.knot(17.75, 11.25, 0.7, 'ink', { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
