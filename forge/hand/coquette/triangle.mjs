// forge/hand/coquette/triangle.mjs — a full-size blush satin triangle with the bow tied at its apex
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[12, 2.6], [22.2, 20.6], [1.8, 20.6]], 2)),
    k.bow(12, 5.4, 0.66, 0),
  ].flat(Infinity).filter(Boolean))
}
