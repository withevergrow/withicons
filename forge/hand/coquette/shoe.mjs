// forge/hand/coquette/shoe.mjs — a blush low-top sneaker with a cream rubber sole and toe cap, a rose heel tab and red laces
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const u = k.path('M2.4 18.4 V7.6 C2.4 6.4 3.4 5.9 4.3 6.6 C6 7.9 8.2 7.6 9.6 5.7 C10.3 4.8 11.3 4.8 12 5.7 L15 9.6 C16.2 11.1 17.8 11.5 19.4 12 C21.6 12.7 22.6 14.6 22.6 18.4 Z')
  return paint([
    k.body(u),
    k.rose(k.inter(u, k.path('M0 4 H5 C5.8 9 5.6 14 5 20 H0 Z')), { plate: 'K' }),
    k.cream(k.inter(u, k.path('M17.4 20 C17 16.4 18 13.6 20.4 11 L25 11 V20 Z'))),
    k.satin(k.union(k.seg(9.6, 10.4, 12.6, 7.9, 1.3), k.seg(11.7, 12.2, 14.4, 10, 1.3), k.seg(13.9, 13.8, 16.4, 11.8, 1.3)), { plate: 'A', ow: 0.4 }),
    k.heart(9.8, 14.4, 2.8, 0, { plate: 'K' }),
    k.cream(k.rr(1.4, 16.6, 23, 20.6, [1.2, 1.2, 2, 2])),
    k.fill(k.tube('M3.6 18.7 H20.8', 0.8), 'c2'),
  ].flat(Infinity).filter(Boolean))
}
