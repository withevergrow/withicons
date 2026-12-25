// forge/hand/coquette/battery.mjs: the family battery at full size, two ribbon-red charge cells in a cream window
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.rr(19.4, 9.6, 23, 14.4, 1.1), { plate: 'K' }),
    k.body(k.rr(1.2, 5.6, 20.6, 18.4, 2.6)),
    k.cream(k.rr(3.3, 7.7, 18.5, 16.3, 1.2), { ow: 0.5 }),
    k.satin(k.union(k.rr(4.7, 9.1, 8.3, 14.9, 0.9), k.rr(9.1, 9.1, 12.7, 14.9, 0.9)), { plate: 'A', ow: 0.42 }),
  ].flat(Infinity).filter(Boolean))
}
