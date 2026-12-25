// forge/hand/coquette/battery-low.mjs — the family battery with a single ribbon-red cell left
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.rr(18.6, 9.6, 22.4, 14.4, 1), { plate: 'A' }),
    k.body(k.rr(1.8, 5.8, 19.8, 18.2, 2.6)), k.cream(k.rr(3.9, 7.9, 17.7, 16.1, 1.2), { ow: 0.45 }),
    k.satin(k.rr(5.3, 9.3, 8.7, 14.7, 0.9), { plate: 'A', ow: 0.42 }),
  ].flat(Infinity).filter(Boolean))
}
