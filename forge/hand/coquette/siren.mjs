// forge/hand/coquette/siren.mjs — a rose beacon dome on a blush base with gold light rays
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.union(k.seg(12, 1.8, 12, 3.6, 2.2), k.seg(3.8, 5, 5.2, 6.4, 2.2), k.seg(20.2, 5, 18.8, 6.4, 2.2)), { plate: 'S' }),
    k.rose(k.path('M5.4 18.4 V12.8 A6.6 6.6 0 0 1 18.6 12.8 V18.4 Z'), { plate: 'K' }),
    k.heart(12, 12.8, 5.4, 0, { plate: 'A' }),
    k.body(k.rr(2.6, 17, 21.4, 21.6, 1.7)),
  ].flat(Infinity).filter(Boolean))
}
