// forge/hand/coquette/minus.mjs: a bold satin bar with a red heart sewn at its middle, the sibling of plus and close
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.pill(1.5, 9.9, 22.5, 14.1)),
    k.fill(k.heartShape(12, 12.3, 2.9), 'c3'),
  ].flat(Infinity).filter(Boolean))
}
