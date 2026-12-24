// forge/hand/coquette/zap.mjs — one clean blush satin bolt (the old red facet cut it in half)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.zap(k),
    k.sparkle(19.4, 4.2, 1.8),
  ].flat(Infinity).filter(Boolean))
}
