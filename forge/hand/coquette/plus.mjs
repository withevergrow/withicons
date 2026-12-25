// forge/hand/coquette/plus.mjs: a bold satin plus sewn together with a red heart at the crossing
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M12 3.4 V20.6 M3.4 12 H20.6', 4)),
    k.fill(k.heartShape(12, 12.3, 2.9), 'c3'),
  ].flat(Infinity).filter(Boolean))
}
