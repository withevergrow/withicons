// forge/hand/coquette/spray-can.mjs — an aerosol can with a gold nozzle, cream shoulder and heart label, puffing a widening cloud of rose dots
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union(k.disc(13.3, 5.2, 1), k.disc(16.6, 3.1, 1.25), k.disc(16.7, 7.3, 1.25), k.disc(20.8, 1.9, 1.45), k.disc(21, 5.9, 1.45), k.disc(20.8, 9.9, 1.45)), { plate: 'S', ow: 0.4 }),
    k.gold(k.union(k.rr(6.4, 3.4, 10.6, 7.2, 1), k.rect(7.2, 6, 9.8, 9))),
    k.cream(k.path('M3.4 12.6 C3.4 9.4 5.2 7.6 8.5 7.6 C11.8 7.6 13.6 9.4 13.6 12.6 Z')),
    k.body(k.rr(2.8, 11, 14.2, 22, [1, 1, 2.2, 2.2])),
    k.rose(k.rr(2.8, 11, 14.2, 13, 0.9), { plate: 'K' }),
    k.heart(8.5, 17.6, 5, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
