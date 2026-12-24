// forge/hand/coquette/mountain.mjs: two peaks with drifting cream snow caps, a gold flagpole and a red heart pennant on the summit
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const peak = k.poly([[9.6, 4.6], [19.6, 21.8], [-0.4, 21.8]], 1.3)
  const back = k.poly([[17, 9.4], [24.4, 21.8], [9.6, 21.8]], 1.3)
  return paint([
    k.rose(back, { plate: 'K' }),
    k.gold(k.seg(9.6, 1.6, 9.6, 7, 1.2), { plate: 'K', ow: 0.36 }),
    k.body(peak),
    k.cream(k.inter(peak, k.path('M9.6 2 L14 11 C13 12.4 12 12.2 11.4 11 C10.8 12.8 9 13.2 8.2 11.6 C7.4 12.8 6 12.6 5 11 Z')), { ow: 0.5 }),
    k.heart(12.2, 3.1, 4.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
