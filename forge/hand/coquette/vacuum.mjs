// forge/hand/coquette/vacuum.mjs — an upright vacuum leaning back: rose floor head, a cream dust cup, blush body and a gold loop handle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, 17, 8, 19)
  return paint([
    k.gold(k.tube(R(k.along('M8.2 8 V2.2 C8.2 -0.6 13 -0.6 13 2.2 C13 4.4 10.4 4.4 8.2 5.6', 0.4)), 1.9)),
    k.body(k.poly(R([[4.6, 5.8], [11.8, 5.8], [12.8, 19], [3.6, 19]]), 1.6)),
    k.cream(k.poly(R([[6, 7.4], [10.4, 7.4], [10.8, 12.8], [5.6, 12.8]]), 0.9), { ow: 0.5 }),
    k.fill(k.poly(R([[6.4, 10.4], [8.2, 9.8], [10, 10.6], [10.2, 12.2], [6.2, 12.2]]), 0.5), 'c2'),
    k.rose(k.path('M1.4 21.8 V20.2 C1.4 17.8 3.2 16.6 5.6 16.6 H13 C17.4 16.6 20.8 18 22 20.2 C22.5 21.1 22 21.8 21.2 21.8 Z')),
    k.heart(12.4, 19.2, 3, 0, { plate: 'A' }),
    k.pearl(5.4, 20.6, 1.9, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
