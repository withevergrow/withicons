// forge/hand/coquette/toilet.mjs — a cistern with a gold flush, the lid up, a rose seat over a blush bowl
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[9.6, 17], [16.8, 17], [17.4, 22.2], [8, 22.2]], 0.8), { plate: 'A' }),
    k.body(k.rr(2.4, 3.4, 8.6, 15.4, 1.2)),
    k.rose(k.pill(1.6, 2, 9.4, 4.8), { plate: 'K' }), k.gold(k.pill(3.9, 6.6, 7.1, 8.2), { ow: 0.42 }),
    k.cream(k.tube('M10.2 11.6 L11.8 4.4', 2.6)),
    k.body(k.path('M5.4 12.6 H21.4 C21.2 16.6 18.2 19.4 14 19.4 H10.6 C7.6 19.4 5.4 17 5.4 12.6 Z')),
    k.rose(k.pill(6.6, 11, 22.4, 13.8), { plate: 'K' }),
    k.heart(13.6, 16.3, 3.6, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
