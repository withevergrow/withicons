// forge/hand/coquette/image.mjs: a blush frame round a cream picture: two rose hills and a gold sun
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const m = k.rr(4.2, 5.4, 19.8, 18.6, 1)
  return paint([
    k.body(k.rr(1.8, 3, 22.2, 21, 2.6)),
    k.cream(m, { ow: 0.5 }),
    k.gold(k.disc(15.8, 9.2, 1.9), { plate: 'A', ow: 0.42 }),
    k.rose(k.inter(k.poly([[10.6, 21], [16, 12.4], [22, 21]], 1.2), k.inset(m, 0.2)), { plate: 'A', ow: 0.5 }),
    k.body(k.inter(k.poly([[1, 21], [8.8, 9], [16, 21]], 1.4), k.inset(m, 0.2)), { plate: 'A', ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
