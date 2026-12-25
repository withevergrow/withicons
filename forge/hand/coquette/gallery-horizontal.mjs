// forge/hand/coquette/gallery-horizontal.mjs — a framed picture in front, its neighbours peeking out on both sides
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const m = k.rr(8, 5.2, 16, 18.8, 1)

export default function render() {
  return paint([
    k.rose(k.rr(1.8, 6.4, 9, 17.6, 1.8), { plate: 'A' }), k.rose(k.rr(15, 6.4, 22.2, 17.6, 1.8), { plate: 'A' }),
    k.body(k.rr(6, 3.2, 18, 20.8, 2.4)), k.cream(m, { ow: 0.45 }),
    k.satin(k.inter(k.union(k.poly([[5.4, 20.4], [10.4, 12.4], [15, 20.4]], 1), k.poly([[10.6, 20.4], [14.6, 14.6], [18.6, 20.4]], 1)), k.inset(m, 0.2)), { plate: 'K', ow: 0.42 }),
    k.gold(k.disc(13.4, 8.8, 1.5), { plate: 'K', ow: 0.4 }),
  ].flat(Infinity).filter(Boolean))
}
