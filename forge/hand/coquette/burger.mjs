// forge/hand/coquette/burger.mjs — a stacked burger that touches: seeded bun, ruffled lettuce, melting gold cheese, red patty
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(3, 16.2, 21, 21.4, [0.6, 0.6, 3, 3])),
    k.satin(k.pill(2.2, 13.4, 21.8, 17.6), { plate: 'A' }),
    k.gold(k.poly([[3, 11], [21, 11], [20.4, 14], [18.4, 14.2], [15.4, 17], [12.4, 14.2], [3.6, 14]], 0.4), { plate: 'A', ow: 0.5 }),
    k.rose(k.union(k.rect(3.6, 10, 20.4, 12), [3.4, 6.3, 9.15, 12, 14.85, 17.7, 20.6].map(x => k.disc(x, 11.3, 1.65))), { plate: 'K' }),
    k.body(k.path('M3.6 10.8 A1 1 0 0 1 2.6 9.7 C3 5.4 6.8 2.6 12 2.6 C17.2 2.6 21 5.4 21.4 9.7 A1 1 0 0 1 20.4 10.8 Z')),
    k.cream(k.union(k.ellipse(8, 7.2, 1, 0.7, -25), k.ellipse(12, 5.4, 1, 0.7), k.ellipse(16, 7.2, 1, 0.7, 25), k.ellipse(12.2, 8.6, 1, 0.7)), { ow: 0.3 }),
  ].flat(Infinity).filter(Boolean))
}
