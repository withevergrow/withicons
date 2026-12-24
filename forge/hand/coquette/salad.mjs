// forge/hand/coquette/salad.mjs — a heaped bowl: ruffled leaves, a tomato, a slice of egg
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union([[4.8, 9.8, 2.5], [7, 6.8, 2.6], [10.8, 4.9, 2.6], [14.6, 5, 2.6], [17.8, 7, 2.6], [19.4, 10, 2.4]].map(a => k.disc(...a)), k.rect(5, 8, 19, 13)), { plate: 'A' }),
    k.ink('M12.2 7.6 V4.6 M9.2 5.4 L8.4 3.6 M16.2 5.4 L16.8 3.8', 0.8, { plate: 'A' }),
    k.satin(k.disc(15.4, 9.6, 3.5), { plate: 'A' }),
    k.cream(k.disc(9, 9.4, 3.6), { plate: 'A' }), k.gold(k.disc(9, 9, 1.7), { plate: 'A', ow: 0.4 }),
    k.rose(k.rr(8, 18.6, 16, 21.8, 1), { plate: 'K' }),
    k.body(k.path('M2.4 12.6 H21.6 C21.4 17.4 17.4 20.4 12 20.4 C6.6 20.4 2.6 17.4 2.4 12.6 Z')),
    k.body(k.pill(1.6, 11.2, 22.4, 13.8)),
  ].flat(Infinity).filter(Boolean))
}
