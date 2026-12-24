// forge/hand/coquette/plane.mjs: an airliner climbing to the upper right: slim blush fuselage, swept rose wings and tail, a cream cockpit and a heart on the wing root
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, 45, 12, 12).map(([x, y]) => [12.2 + (x - 12) * 0.95, 11.7 + (y - 12) * 0.95])
  const mir = p => p.map(([x, y]) => [24 - x, y])
  const wing = [[12, 7.6], [23.2, 15.4], [23.2, 18.4], [12, 15]]
  const tail = [[12, 18.4], [16.8, 21.6], [16.8, 24], [12, 22.8]]
  return paint([
    k.rose(k.union(k.poly(R(wing), 0.7), k.poly(R(mir(wing)), 0.7)), { plate: 'K' }),
    k.rose(k.union(k.poly(R(tail), 0.5), k.poly(R(mir(tail)), 0.5)), { plate: 'K' }),
    k.body(k.poly(R([[12, -1.6], [13.5, 0], [14.4, 2.6], [14.4, 14], [13.2, 24.2], [10.8, 24.2], [9.6, 14], [9.6, 2.6], [10.5, 0]]), 1)),
    k.cream(k.inter(k.poly(R([[10.6, 3.6], [11, 1.8], [13, 1.8], [13.4, 3.6]]), 0.3)), { ow: 0.4 }),
    k.heart(...R([[12, 11.2]])[0], 3.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
