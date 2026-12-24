// forge/hand/coquette/signal.mjs: four stout satin bars rising from blush to ribbon red, a small heart over the shortest
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.rr(1.8, 15.6, 5.8, 21.2, 1.5), k.rr(7.2, 11.4, 11.2, 21.2, 1.5))),
    k.rose(k.rr(12.6, 7.2, 16.6, 21.2, 1.5), { plate: 'K' }),
    k.satin(k.rr(18, 2.8, 22, 21.2, 1.5), { plate: 'K' }),
    k.heart(4.4, 7.4, 4.4, -12),
  ].flat(Infinity).filter(Boolean))
}
