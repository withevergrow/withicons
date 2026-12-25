// forge/hand/coquette/ambulance.mjs — a blush van with a red beacon, a cream cross roundel, a side stripe and gold headlight
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const van = k.path('M3.8 4.8 H14.2 A1.6 1.6 0 0 1 15.5 5.5 L18.6 10 L20.7 10.7 A1.9 1.9 0 0 1 22 12.5 V17.2 A1.6 1.6 0 0 1 20.4 18.8 H3.6 A1.6 1.6 0 0 1 2 17.2 V6.6 A1.8 1.8 0 0 1 3.8 4.8 Z')

export default function render() {
  return paint([
    k.satin(k.rr(8.4, 2, 12.6, 6, 1.3), { plate: 'K' }),
    k.body(van),
    k.fill(k.inter(k.rect(0, 14.4, 24, 16), k.inset(van, 0.6)), 'c2'),
    k.cream(k.poly([[13.2, 7], [14.6, 7], [17, 10.6], [13.2, 10.6]], 0.5), { plate: 'A', ow: 0.5 }),
    k.cream(k.disc(7.4, 10.2, 3.6), { plate: 'A', ow: 0.5 }), k.satin(k.tube('M7.4 8.2 V12.2 M5.4 10.2 H9.4', 1.7), { plate: 'A', ow: 0.35 }),
    k.gold(k.disc(20.4, 13.4, 0.95), { ow: 0.4 }),
    k.rose(k.union(k.disc(6.6, 18.8, 2.7), k.disc(17.2, 18.8, 2.7)), { plate: 'A' }), k.pearl(6.6, 18.8, 1.1, { plate: 'A' }), k.pearl(17.2, 18.8, 1.1, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
