// forge/hand/coquette/hash.mjs: an even, full-weight satin hash with a red heart in its middle window
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M9.4 3 L7 21 M17 3 L14.6 21 M3.4 8.8 H21 M3 15.2 H20.6', 2.6)),
    k.heart(12, 12.2, 2.9, 0),
  ].flat(Infinity).filter(Boolean))
}
