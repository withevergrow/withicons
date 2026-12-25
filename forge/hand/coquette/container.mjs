// forge/hand/coquette/container.mjs — a shipping container: corrugated blush side, rose door end with gold lock rods; the old one was a box with three slots
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const side = k.poly([[1.6, 8.6], [15, 8.6], [15, 20.4], [1.6, 20.4]], 0.5)

export default function render() {
  return paint([
    k.cream(k.poly([[1.6, 9.2], [8, 4], [22.4, 4], [15.4, 9.2]], 0.5)),
    k.rose(k.poly([[14.4, 8.8], [22.4, 3.6], [22.4, 15], [14.4, 20.4]], 0.5), { plate: 'K' }),
    k.body(side),
    k.fill(k.union([3.5, 5.9, 8.3, 10.7, 13.1].map(x => k.pill(x - 0.5, 10.6, x + 0.5, 18.4))), 'c2', { plate: 'A' }),
    k.gold(k.union(k.seg(17.3, 9.2, 17.3, 16.2, 0.95), k.seg(20, 7.4, 20, 14.4, 0.95)), { plate: 'A', ow: 0.26 }),
  ].flat(Infinity).filter(Boolean))
}
