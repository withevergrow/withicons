// forge/hand/coquette/check.mjs: a bold satin ribbon check, a small red heart floating in the free top-left corner
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M4 12.8 L9.8 18.6 L20.4 6.4', 4)),
    k.heart(7, 6, 4.6, -12),
  ].flat(Infinity).filter(Boolean))
}
