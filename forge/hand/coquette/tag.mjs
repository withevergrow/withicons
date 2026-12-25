// forge/hand/coquette/tag.mjs: a blush price tag hanging from a gold cord, a pearl eyelet and an upright red heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.poly([[2.6, 6.4], [6.4, 2.6], [12.6, 2.6], [22.4, 12.4], [12.4, 22.4], [2.6, 12.6]], 1.6)),
    k.cream(k.disc(7.4, 7.4, 1.9), { ow: 0.55 }),
    k.heart(13.3, 13.5, 6.2, 0, { plate: 'K' }),
    k.gold(k.tube('M7.4 7.4 C5 7 2.4 5 1.8 2', 1.3), { ow: 0.36 }),
  ].flat(Infinity).filter(Boolean))
}
