// forge/hand/coquette/hospital-bed.mjs — a hospital bed with a raised backrest, cream pillow and mattress, blush blanket, gold frame on wheels, and a red cross
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.union(k.tube('M3 17 H21', 1.9), k.tube('M4.6 17 V20 M19.4 17 V20', 1.7)), { plate: 'K' }),
    k.rose(k.pill(1.4, 5, 3.9, 18.6), { plate: 'K' }),
    k.cream(k.tube('M5.4 8.4 L9.8 14 H19', 3.7), { plate: 'A' }),
    k.body(k.path('M9.4 12.9 C11 10.8 13 10.6 15 10.8 L18.6 11 C20 11.2 20.6 12 20.6 13.4 V16.4 H10.4 C8.8 16.4 8.4 14.4 9.4 12.9 Z'), { plate: 'A' }),
    k.cream(k.ellipse(6.7, 7.6, 3, 1.7, 52), { plate: 'A' }),
    k.rose(k.pill(20, 9.8, 22.5, 18.6), { plate: 'K' }),
    k.rose(k.union(k.disc(4.6, 20.6, 2), k.disc(19.4, 20.6, 2))), k.pearl(4.6, 20.6, 0.8, { plate: 'A' }), k.pearl(19.4, 20.6, 0.8, { plate: 'A' }),
    k.satin(k.union(k.rr(13.6, 1.4, 16.2, 8.6, 0.8), k.rr(11.3, 3.7, 18.5, 6.3, 0.8)), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
