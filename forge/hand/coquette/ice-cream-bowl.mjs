// forge/hand/coquette/ice-cream-bowl.mjs — a sundae coupe: three scoops with a cherry and a gold wafer in a blush bowl with a heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.poly([[18.2, 1.8], [20.6, 2.9], [16.9, 11], [14.6, 9.8]], 0.5)),
    k.rose(k.disc(16.2, 10, 3.9)),
    k.cream(k.disc(7.8, 10, 3.9), { plate: 'A' }),
    k.body(k.disc(12, 8, 4.2), { plate: 'A' }),
    k.satin(k.disc(11.6, 3.4, 1.8), { plate: 'A' }),
    k.gold(k.union(k.rect(10.9, 17, 13.1, 21), k.pill(7.2, 20, 16.8, 22.2)), { plate: 'K' }),
    k.body(k.path('M3.4 12 H20.6 C20.6 16.4 17 19 12 19 C7 19 3.4 16.4 3.4 12 Z')),
    k.rose(k.pill(2.2, 11, 21.8, 13.3), { plate: 'K' }),
    k.heart(12, 15.9, 3.2, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
