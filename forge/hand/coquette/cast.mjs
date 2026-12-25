// forge/hand/coquette/cast.mjs — a cream screen in a blush frame with three clean cast waves in its corner
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const C = [3.4, 19.4], arc = r => k.inter(k.ring(C[0], C[1], r, 2.3), k.poly([[C[0], C[1]], [C[0], 0], [24, 0], [24, C[1]]], 0))
const hole = k.disc(C[0], C[1], 11.3), scr = k.rr(2, 3.2, 22, 20.6, 2.6)

export default function render() {
  return paint([
    k.body(k.cut(scr, hole)),
    k.cream(k.cut(k.rr(4, 5.2, 20, 18.6, 1.1), k.disc(C[0], C[1], 13)), { ow: 0.45 }),
    k.satin(k.tube(k.circlePts(C[0], C[1], 9.4, -90, 0), 2.3), { plate: 'A' }),
    k.satin(k.tube(k.circlePts(C[0], C[1], 5.4, -90, 0), 2.3), { plate: 'A' }),
    k.gold(k.disc(C[0], C[1], 1.7), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
