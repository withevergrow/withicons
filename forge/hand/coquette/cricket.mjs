// forge/hand/coquette/cricket.mjs — a full-size blush bat with a spliced shoulder and a bound red grip, beside a red ball with a cream seam
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const T = p => rotP(p, 40, 11.4, 12)
  const seam = 'M15.6 15.4 Q18.8 16.8 20 20.6'
  return paint([
    k.satin(k.poly(T([[10.2, -0.6], [12.6, -0.6], [12.5, 10], [10.3, 10]]), 0.9), { plate: 'K' }),
    k.fill(k.union(...[1.6, 3.4, 5.2].map(y => k.tube(T([[10.8, y + 0.4], [12, y - 0.4]]), 0.55))), 'edge'),
    k.body(k.poly(T([[10, 7.6], [12.8, 7.6], [15, 10], [15.1, 23], [13.8, 24], [9, 24], [7.7, 23], [7.8, 10]]), 0.9)),
    k.ink(k.tube(T([[10, 8], [11.4, 13], [12.8, 8]]), 0.75), 0),
    k.satin(k.disc(18, 18, 3.9), { plate: 'A' }),
    k.fill(k.tube(seam, 0.75), 'edge', { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
