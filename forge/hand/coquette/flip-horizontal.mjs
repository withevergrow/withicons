// forge/hand/coquette/flip-horizontal.mjs — a blush sail and its pale mirror image either side of a dashed red axis; the old halves did not match
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[9.7, 1.2], [9.7, 19.8], [0.6, 19.8]], 0.7)),
    k.cream(k.poly([[14.3, 1.2], [14.3, 19.8], [23.4, 19.8]], 0.7)),
    k.satin(k.union([2.6, 8.2, 13.8, 19.4].map(y => k.seg(12, y, 12, y + 2, 1.5))), { plate: 'K', ow: 0.4 }),
  ].flat(Infinity).filter(Boolean))
}
