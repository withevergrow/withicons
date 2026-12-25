// forge/hand/coquette/tree-pine.mjs — three satin tiers on a gold trunk, each tier skirting the one below
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.rr(10.3, 17, 13.7, 22.4, 0.8), { plate: 'A' }),
    k.body(k.poly([[12, 8], [20.8, 19.4], [3.2, 19.4]], 1.1)),
    k.body(k.poly([[12, 4.6], [19, 14.2], [5, 14.2]], 1)),
    k.body(k.poly([[12, 1], [17, 9], [7, 9]], 0.9)),
  ].flat(Infinity).filter(Boolean))
}
