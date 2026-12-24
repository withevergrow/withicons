// forge/hand/coquette/trumpet.mjs — a gold trumpet with a wide flared bell, a looped tube, three rose valves with pearl caps and a mouthpiece
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.cut(k.rr(4.2, 8, 18, 18.4, 5), k.rr(6.3, 10, 15.9, 16.3, 3)), { plate: 'K' }),
    k.gold(k.union(k.tube('M2.4 9 H14', 2), k.poly([[1, 6.8], [2.6, 7], [3.6, 9], [2.6, 11], [1, 11.2]], 0.5))),
    k.gold(k.path('M12 8 C16 7.9 18.8 6.6 20.4 2.8 H22.4 V15.2 H20.4 C18.8 11.4 16 10.1 12 10 Z'), { plate: 'K' }),
    k.rose(k.pill(21, 2, 23, 16), { plate: 'K' }),
    k.gold(k.union(k.seg(7.9, 4.2, 7.9, 8, 1.2), k.seg(11, 4.2, 11, 8, 1.2), k.seg(14.1, 4.2, 14.1, 8, 1.2))),
    k.rose(k.union(k.rr(6.7, 6.2, 9.1, 14.4, 0.9), k.rr(9.8, 6.2, 12.2, 14.4, 0.9), k.rr(12.9, 6.2, 15.3, 14.4, 0.9)), { ow: 0.5 }),
    k.pearl(7.9, 3.8, 1.15, { plate: 'A' }), k.pearl(11, 3.8, 1.15, { plate: 'A' }), k.pearl(14.1, 3.8, 1.15, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
