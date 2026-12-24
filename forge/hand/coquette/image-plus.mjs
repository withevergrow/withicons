// forge/hand/coquette/image-plus.mjs: the blush-framed picture with the family's red plus badge at the lower right
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { badge } from '../../styles/_coquette-family.mjs'

export default function render() {
  const m = k.rr(3.4, 5, 18.2, 16.8, 1)
  return paint([
    k.body(k.rr(1.2, 3, 20.4, 19, 2.6)),
    k.cream(m, { ow: 0.5 }),
    k.gold(k.disc(14.8, 8.4, 1.8), { plate: 'A', ow: 0.42 }),
    k.rose(k.inter(k.poly([[9.6, 19], [15, 11.4], [21, 19]], 1.2), k.inset(m, 0.2)), { plate: 'A', ow: 0.5 }),
    k.body(k.inter(k.poly([[0.4, 19], [7.8, 8], [14.6, 19]], 1.4), k.inset(m, 0.2)), { plate: 'A', ow: 0.5 }),
    badge(k, 'plus', 18.4, 17.8, 4.5),
  ].flat(Infinity).filter(Boolean))
}
