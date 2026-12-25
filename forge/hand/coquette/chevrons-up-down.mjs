// forge/hand/coquette/chevrons-up-down.mjs: two matching satin chevrons, blush over rose, with a red heart resting between them
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M6 8.6 L12 2.9 L18 8.6', 3.4)),
    k.body(k.tube('M6 15.6 L12 21.3 L18 15.6', 3.4)),
    k.heart(12, 12.3, 4.6, 0),
  ].flat(Infinity).filter(Boolean))
}
