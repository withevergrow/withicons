// forge/hand/coquette/refresh.mjs: two satin arcs, blush and rose, chasing each other with full arrowheads round a red heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const head = (a) => { const r = 7.8, p = (q, t) => [12 + q * Math.cos(t * Math.PI / 180), 12 + q * Math.sin(t * Math.PI / 180)]; return k.poly([p(r - 4, a), p(r + 4, a), p(r + 0.9, a + 47)], 0.8) }
  const arc = a => k.union(k.tube(k.circlePts(12, 12, 7.8, a - 112, a + 4), 3), head(a))
  return paint([
    k.body(arc(-48)),
    k.rose(arc(132), { plate: 'K' }),
    k.heart(12, 12.3, 5, 0),
  ].flat(Infinity).filter(Boolean))
}
