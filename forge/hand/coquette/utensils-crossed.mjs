// forge/hand/coquette/utensils-crossed.mjs — a gold fork and a cream knife with a rose handle, crossed and tied together with a little red bow
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const F = rotP([[7.9, 0.9], [9.6, 0.9], [9.6, 5.6], [11.15, 5.6], [11.15, 0.9], [12.85, 0.9], [12.85, 5.6], [14.4, 5.6], [14.4, 0.9], [16.1, 0.9], [16.1, 7], [15.3, 9], [13.3, 10.4], [13.5, 23], [10.5, 23], [10.7, 10.4], [8.7, 9], [7.9, 7]], 45)
  const B = rotP([[10.2, 13.4], [10.2, 2], [10.9, 0.7], [12.3, 1], [13.8, 3.4], [14.5, 7], [14.3, 13.4]], -45)
  const H = rotP([[10.2, 12.6], [13.6, 12.6], [13.9, 23.2], [10.2, 23.2]], -45)
  return paint([
    k.rose(k.poly(H, 1.3), { plate: 'K' }),
    k.cream(k.poly(B, 0.5)),
    k.gold(k.poly(F, 0.7), { plate: 'K' }),
    k.bow(12, 12.6, 0.62, 0),
  ].flat(Infinity).filter(Boolean))
}
