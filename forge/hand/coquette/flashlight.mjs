// forge/hand/coquette/flashlight.mjs — a slanted torch: ribbed blush barrel, gold collar, wide head with a cream lens and three gold rays
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const R = p => rotP(p, 45, 12, 12).map(([x, y]) => [x - 2.4, y + 2.4]), S = (pts, r) => k.poly(R(pts), r), t = (x0, y0, x1, y1, w) => k.seg(...R([[x0, y0], [x1, y1]]).flat(), w)

export default function render() {
  return paint([
    k.gold(k.union(t(12, 0, 12, -1.8, 1.6), t(16.2, 1.2, 17.4, -0.2, 1.6), t(7.8, 1.2, 6.6, -0.2, 1.6)), { plate: 'S' }),
    k.body(S([[9, 12], [15, 12], [15, 21.8], [9, 21.8]], 1.6)),
    k.ink(k.union(t(10.4, 18.4, 13.6, 18.4, 0.8), t(10.4, 19.8, 13.6, 19.8, 0.8)), 0),
    k.rose(S([[6, 5], [18, 5], [15.4, 11.8], [8.6, 11.8]], 1), { plate: 'K' }),
    k.gold(S([[8.2, 10.6], [15.8, 10.6], [15.8, 12.9], [8.2, 12.9]], 0.7), { plate: 'K' }),
    k.cream(k.ellipse(...R([[12, 4.8]])[0], 6.5, 1.9, 45), { ow: 0.5 }),
    k.satin(k.disc(...R([[12, 15.6]])[0], 1.35), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
