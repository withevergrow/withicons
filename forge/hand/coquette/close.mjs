// forge/hand/coquette/close.mjs: a bold satin cross whose two ribbons are sewn together with a red heart at the crossing
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M5.2 5.2 L18.8 18.8 M18.8 5.2 L5.2 18.8', 4)),
    k.fill(k.heartShape(12, 12.3, 2.9), 'c3'),
  ].flat(Infinity).filter(Boolean))
}
