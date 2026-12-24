// forge/hand/coquette/baggage-claim.mjs — a strapped blush suitcase with a gold handle and heart tag riding a rose conveyor on pearl rollers
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M9 6.4 V4 A1.3 1.3 0 0 1 10.3 2.7 H13.7 A1.3 1.3 0 0 1 15 4 V6.4', 1.8)),
    k.body(k.rr(3.8, 5.2, 20.2, 15.8, 2.6), { plate: 'A' }),
    k.rose(k.union(k.rect(6.6, 5.2, 8.8, 15.8), k.rect(15.2, 5.2, 17.4, 15.8)), { ow: 0.45 }),
    k.heart(12, 10.6, 4, 0, { plate: 'A' }),
    k.rose(k.pill(1.4, 15.8, 22.6, 21.8), { plate: 'K' }),
    k.pearl(5, 18.8, 1.5, { plate: 'K' }), k.pearl(9.67, 18.8, 1.5, { plate: 'K' }), k.pearl(14.33, 18.8, 1.5, { plate: 'K' }), k.pearl(19, 18.8, 1.5, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
