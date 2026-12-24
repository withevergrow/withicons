// forge/hand/coquette/pizza.mjs — a slice with a golden crust, blush cheese and ribbon-red pepperoni, one of them a heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { parsePath } from '../../kernel/geom.mjs'

export default function render() {
  return paint([
    k.body(k.poly(parsePath('M3.6 6.6 Q12 2.6 20.4 6.6 L13.4 21.4 A1.6 1.6 0 0 1 10.6 21.4 Z')[0].pts, 0.4)),
    k.satin(k.union(k.disc(8.2, 10.4, 1.9), k.disc(14.2, 16, 1.6)), { plate: 'A', ow: 0.45 }),
    k.heart(14.4, 11, 4.6, 0, { plate: 'A' }),
    k.pearl(11.4, 14.2, 0.75, { plate: 'A' }),
    k.gold(k.tube('M3.6 6 Q12 1.6 20.4 6', 3.8), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
