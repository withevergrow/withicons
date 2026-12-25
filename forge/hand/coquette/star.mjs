// forge/hand/coquette/star.mjs: a full, softly rounded satin star with a gold twinkle beside it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.star(12, 13.1, 12.6, 6.1, 1.3)),
    k.sparkle(20.6, 3.4, 1.9),
  ].flat(Infinity).filter(Boolean))
}
