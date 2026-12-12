// forge/hand/plush/cricket.mjs: a cricket bat on the diagonal, a wide sunflower willow blade with a spine seam tapering
// at the shoulders into a thin tomato grip with wrap bands, and a separate tomato ball with a cream seam well clear of it.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const r = f => P.rot(f, 45, 12, 12)
  const blade = P.poly([[9.25, 9.25], [10.75, 7.5], [13.25, 7.5], [14.75, 9.25], [14.75, 22], [9.25, 22]], [0.8, 0.6, 0.6, 0.8, 2.4, 2.4])
  const pieces = [
    P.felt('c1', r(P.pill(10.9, 0.75, 13.1, 8.5)), { part: 'K', stitch: false, out: 0.5 }),
    P.thread([[[10.9, 3], [13.1, 3]], [[10.9, 5], [13.1, 5]]].map(l => l.map(([x, y]) => { const c = Math.SQRT1_2, u = x - 12, v = y - 12; return [12 + u * c - v * c, 12 + u * c + v * c] })), { w: 0.55, role: 'edge', op: 0.85, part: 'K' }),
    P.felt('c2', r(blade), { part: 'K', seam: [[[12, 9.5], [12, 20.5]].map(([x, y]) => { const c = Math.SQRT1_2, u = x - 12, v = y - 12; return [12 + u * c - v * c, 12 + u * c + v * c] })] }),
    P.felt('c1', P.circle(18.25, 18.25, 2.75), { part: 'A', stitch: false }),
    P.thread('M16.4 16.6 C17.6 17.5 18.9 18.9 19.9 20.1', { w: 0.5, role: 'edge', op: 0.9, part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
