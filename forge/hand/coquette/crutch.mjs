// forge/hand/coquette/crutch.mjs — an underarm crutch leaning at an angle: padded rose top, blush rails, a red grip, gold shaft and rubber tip
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, 24, 12, 12).map(([x, y]) => [12 + (x - 11.7) * 0.9, 12.3 + (y - 12) * 0.9])
  return paint([
    k.gold(k.tube(R([[12, 14], [12, 21]]), 2.4), { plate: 'K' }),
    k.body(k.union(k.tube(R([[8.4, 2.4], [8.7, 9.6], [12, 16.6]]), 2.2), k.tube(R([[15.6, 2.4], [15.3, 9.6], [12, 16.6]]), 2.2))),
    k.satin(k.tube(R([[8.6, 8.6], [15.4, 8.6]]), 2.5), { plate: 'K' }),
    k.rose(k.tube(R([[7.4, 1.2], [16.6, 1.2]]), 3.5), { plate: 'K' }),
    k.rose(k.poly(R([[10.2, 20], [13.8, 20], [14.3, 23.4], [9.7, 23.4]]), 0.8), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
