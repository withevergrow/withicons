// forge/hand/coquette/magnet.mjs — a horseshoe magnet with cream poles, a heart and gold pull marks; the old poles were the same pink as the body
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const U = k.cut(k.union(k.disc(12, 13.4, 8.4), k.rect(3.6, 5.4, 20.4, 13.4)), k.disc(12, 13.4, 3.2), k.rect(8.8, 2, 15.2, 13.4)), S = k.poly([[3.6, 5.4], [8.8, 5.4], [8.8, 23], [15.2, 23], [15.2, 5.4], [20.4, 5.4], [20.4, 23], [3.6, 23]], 0.7)

export default function render() {
  return paint([
    k.gold(k.union(k.seg(3.4, 3, 2.9, 1.9, 1.3), k.seg(6.2, 2.6, 6.2, 1.4, 1.3), k.seg(17.8, 2.6, 17.8, 1.4, 1.3), k.seg(20.6, 3, 21.1, 1.9, 1.3)), { plate: 'A', ow: 0.36 }),
    k.body(U),
    k.cream(k.inter(U, k.rect(2, 2, 22, 9.8))),
    k.heart(12, 19.1, 3.6, 0),
  ].flat(Infinity).filter(Boolean))
}
