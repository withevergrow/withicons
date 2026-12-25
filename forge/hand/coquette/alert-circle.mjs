// forge/hand/coquette/alert-circle.mjs: a blush satin button with a bold ribbon-red exclamation and a bow on its rim
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.disc(12, 12.2, 9.6)),
    k.satin(k.union(k.seg(12, 7.6, 12, 12.6, 3), k.disc(12, 17.1, 1.6)), { plate: 'A' }),
    k.bow(18.6, 4.7, 0.6, 24),
  ].flat(Infinity).filter(Boolean))
}
