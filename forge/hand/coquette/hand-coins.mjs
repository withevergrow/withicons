// forge/hand/coquette/hand-coins.mjs — an open palm in a rose cuff under two real gold coins
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.disc(17.6, 5.4, 3.6), { plate: 'A' }), k.ink(k.ring(17.6, 5.4, 2.2, 0.5), 0, { plate: 'A' }),
    k.gold(k.disc(11.6, 7.6, 5), { plate: 'A' }), k.ink(k.ring(11.6, 7.6, 3.6, 0.5), 0, { plate: 'A' }), k.heart(11.6, 7.8, 3.8, 0, { plate: 'A' }),
    k.body(k.path('M5 14 H9.4 C10.8 14 11.6 14.4 12.6 15.2 L13.4 15.8 H15 C16.2 15.8 16.8 16.6 16.8 17.4 L19.2 15.2 C20.2 14.3 21.4 14.4 22 15.2 C22.6 16 22.4 17 21.6 17.7 L17.6 20.9 C16.6 21.7 15.6 22 14.4 22 H5 Z')),
    k.ink('M16.4 17.6 C16 18.4 15.4 18.7 14.6 18.7 H10.6', 0.9),
    k.rose(k.rr(1.8, 13, 6, 22.6, 1.2), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
