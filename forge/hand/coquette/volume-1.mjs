// forge/hand/coquette/volume-1.mjs — a full-size speaker with one ribbon-red sound wave
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[2.6, 8], [7.4, 8], [13.2, 3.2], [13.2, 20.8], [7.4, 16], [2.6, 16]], 1.4)), k.ink('M7.4 8.8 V15.2', 0.85),
    k.satin(k.tube('M17 7.8 A6 6 0 0 1 17 16.2', 2.6), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
