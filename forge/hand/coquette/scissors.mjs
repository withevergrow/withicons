// forge/hand/coquette/scissors.mjs: sewing scissors: rose finger loops, two gold blades crossing at a pearl screw
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const T = p => p.map(([x, y]) => [x, 24 - y])
  const L = p => rotP(p, 38, 5.6, 5.8)
  const b = L([[7, 5], [13.5, 4.2], [22.5, 4], [26.4, 6.9], [7, 6.8]])
  return paint([
    k.gold(k.poly(b, 0.5), { plate: 'K' }),
    k.gold(k.poly(T(b), 0.5), { plate: 'A' }),
    k.rose(k.ring(5.6, 5.8, 2.9, 2.3), { plate: 'K' }),
    k.rose(k.ring(5.6, 18.2, 2.9, 2.3), { plate: 'A' }),
    k.pearl(13.5, 12, 1.25),
  ].flat(Infinity).filter(Boolean))
}
