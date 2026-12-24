// forge/hand/coquette/sandwich.mjs — a triangle-cut sandwich: soft cream bread with a gold crust, blush lettuce, tomato and cheese, held by a heart pick
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.seg(14, 2.4, 14, 9, 1.05), { plate: 'K' }),
    k.cream(k.rr(2.4, 17.4, 21.6, 21.9, [1, 1, 2, 2])),
    k.gold(k.path('M2.6 16.4 H21.4 V18 H17.6 L14.8 20.2 L12 18 H2.6 Z'), { plate: 'K', ow: 0.5 }),
    k.satin(k.pill(2.4, 14.6, 21.6, 17.2), { plate: 'K' }),
    k.body(k.union(k.rect(3.4, 12.6, 20.6, 14.4), [3.4, 6.84, 10.28, 13.72, 17.16, 20.6].map(x => k.disc(x, 14.1, 1.75))), { plate: 'A' }),
    k.cream(k.poly([[1.9, 13.4], [1.9, 10.6], [14.6, 5], [16.4, 5.2], [22.1, 10.6], [22.1, 13.4]], 1)),
    k.gold(k.rr(1.9, 10.7, 22.1, 13.5, 1.2), { plate: 'K' }),
    k.heart(14, 2.9, 4.2, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
