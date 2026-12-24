// forge/hand/coquette/network.mjs — one parent node over three children on gold wire, boxes big enough to read
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M12 8 V12.4 M4.8 17 V13.4 A1 1 0 0 1 5.8 12.4 H18.2 A1 1 0 0 1 19.2 13.4 V17 M12 12.4 V17', 1.8), { plate: 'A' }),
    k.body(k.rr(7.8, 2, 16.2, 9.2, 2)),
    k.rose(k.union(k.rr(1.8, 15.2, 7.8, 21.4, 1.7), k.rr(9, 15.2, 15, 21.4, 1.7), k.rr(16.2, 15.2, 22.2, 21.4, 1.7)), { plate: 'K' }),
    k.heart(12, 5.8, 4.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
