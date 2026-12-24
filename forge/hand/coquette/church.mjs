// forge/hand/coquette/church.mjs — a chapel with a spired tower, gold cross, heart window and red door; the old one was a single plain outline
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M12 1.4 V5.4 M10.3 2.9 H13.7', 1.4), { plate: 'S', ow: 0.38 }),
    k.body(k.rr(3.2, 13, 20.8, 21.2, 0.7)),
    k.rose(k.poly([[1.6, 15.2], [6.2, 10.4], [17.8, 10.4], [22.4, 15.2]], 0.8), { plate: 'K' }),
    k.cream(k.union(k.arch(4.9, 16.4, 6.9, 19.4), k.arch(17.1, 16.4, 19.1, 19.4)), { ow: 0.36 }),
    k.body(k.rr(8.2, 9.4, 15.8, 21.2, 0.5)),
    k.rose(k.poly([[7, 10.8], [12, 4.4], [17, 10.8]], 0.7), { plate: 'K' }),
    k.heart(12, 13, 3.3, 0, { plate: 'K' }),
    k.satin(k.arch(10, 15.8, 14, 21.1), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
