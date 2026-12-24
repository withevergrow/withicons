// forge/hand/coquette/pin.mjs: a real push pin leaning over: rose cap, waisted blush body, flared collar and a gold needle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, 45, 12, 12)
  const dome = R([[8.7, 3], [15.3, 3], [14.7, 8.4], [15.2, 10.2], [17.6, 12.2], [18.3, 14.8], [5.7, 14.8], [6.4, 12.2], [8.8, 10.2], [9.3, 8.4]])
  return paint([
    k.gold(k.poly(R([[11, 13], [13, 13], [12.7, 21.6], [12, 23.8], [11.3, 21.6]]), 0.2), { plate: 'A' }),
    k.body(k.poly(dome, 0.9)),
    k.rose(k.tube(R([[7.9, 2.3], [16.1, 2.3]]), 3.3), { plate: 'K' }),
    k.heart(...R([[12, 11.6]])[0], 3.8, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
