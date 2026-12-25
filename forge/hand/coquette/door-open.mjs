// forge/hand/coquette/door-open.mjs — a blush door swung into a lit doorway, gold knob and red heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.rr(2.8, 1.8, 21.2, 21.6, [2.6, 2.6, 0, 0]), { plate: 'K' }),
    k.cream(k.rect(5.4, 4.4, 18.6, 21.6), { ow: 0.55 }),
    k.fill(k.poly([[13.4, 18.6], [18.1, 18.6], [18.1, 21.2], [13.4, 21.2]], 0), 'c1'),
    k.body(k.poly([[5.4, 4.2], [14, 6.6], [14, 19.4], [5.4, 21.8]], 0.4)),
    k.heart(9.8, 10.2, 4.2, 0, { plate: 'K' }),
    k.gold(k.disc(12.1, 13.6, 1.1), { plate: 'A', ow: 0.4 }),
    k.body(k.pill(1.4, 20.4, 22.6, 22.8)),
  ].flat(Infinity).filter(Boolean))
}
