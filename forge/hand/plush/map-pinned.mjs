// forge/hand/plush/map-pinned.mjs: a tomato teardrop pin with a cream ring centre (A) standing on a mint ground oval,
// the pin's tip pressed into the middle of the ground.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const pin = P.fillet(P.unite(P.circle(12, 8.5, 6.25), P.poly([[6.6, 11.5], [12, 19], [17.4, 11.5]], [0, 0.9, 0])), 1.4)
  return compose(restoreParts([
    P.felt('c4', P.ellipse(12, 18.75, 9.75, 3.25), { part: 'K' }),
    P.flat('shadow', P.ellipse(12, 18.75, 2.75, 0.9), { part: 'K', op: 0.3 }),
    P.felt('c1', P.cut(pin, P.circle(12, 8.5, 2.75)), { part: 'K' }),
    P.felt('tint', P.circle(12, 8.5, 1.6), { part: 'A', stitch: false, out: 0.5 }),
  ], icon), icon)
}
