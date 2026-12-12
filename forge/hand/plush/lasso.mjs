// forge/hand/plush/lasso.mjs: a rope lasso in one sunflower rope: a large open loop, a wrapped knot (honda) at the join
// in the same rope wrapped with ink thread, and a short tail hanging down with a frayed tip.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const loop = Array.from({ length: 48 }, (_, i) => { const t = i / 48 * Math.PI * 2; const x = 7.6 * Math.cos(t), y = 5.6 * Math.sin(t), a = -0.18; return [11 + x * Math.cos(a) - y * Math.sin(a), 8.5 + x * Math.sin(a) + y * Math.cos(a)] })
  return compose(restoreParts([
    P.tube('c2', loop, 2.4, { part: 'K', closed: true }),
    P.tube('c2', P.linesOf('M14.5 14 C15.5 16.25 14.25 17.75 15.75 19.25 C16.75 20.25 18.25 20 19 21')[0], 2.4, { part: 'A', stitch: false }),
    P.felt('c2', P.rot(P.pill(12.5, 11.75, 16.75, 15), -20, 14.6, 13.4), { part: 'K', stitch: false, out: 0.55 }),
    P.thread([[[13.75, 12.25], [14.25, 14.75]], [[15.25, 11.75], [15.75, 14.25]]], { w: 0.85, role: 'ink', op: 0.7, part: 'K' }),
  ], icon), icon)
}
