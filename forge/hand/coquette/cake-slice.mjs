// forge/hand/coquette/cake-slice.mjs — a wedge of blush sponge with a cream filling, dripping rose icing and a red cherry on top
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[2.2, 12.2], [21.8, 12.2], [21.8, 21.4], [2.2, 21.4]], 1.3)),
    k.cream(k.rect(2.2, 15.9, 21.8, 18.1), { ow: 0.5 }),
    k.rose(k.union(k.poly([[1.4, 13], [15.4, 6], [18.4, 6.2], [21.4, 8.2], [22.1, 10], [22.1, 13]], 0.9), k.rect(2.2, 11.6, 21.8, 13), ...[[3.6, 1.7, 13.6], [7.4, 1.7, 14.6], [11.6, 1.6, 13.2], [15.8, 1.7, 14.8], [20.4, 1.7, 13.6]].map(([x, r, y]) => k.pill(x - r, 10.6, x + r, y + 0.6))), { plate: 'K' }),
    k.gold(k.tube('M15.6 4.4 C15.8 2.8 16.8 1.8 18.4 1.6', 1.05)),
    k.satin(k.disc(15.2, 6.2, 2.5), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
