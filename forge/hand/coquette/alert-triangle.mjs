// forge/hand/coquette/alert-triangle.mjs: a full-size rounded blush warning sign with a bold ribbon-red exclamation
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[12, 0.4], [24.4, 21.6], [-0.4, 21.6]], 2.6)),
    k.satin(k.union(k.seg(12, 9, 12, 13.3, 3), k.disc(12, 17.7, 1.6)), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
