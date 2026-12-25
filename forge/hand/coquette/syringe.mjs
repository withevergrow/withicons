// forge/hand/coquette/syringe.mjs — a plump glass barrel half full of blush serum, gold plunger, fine needle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const T = p => rotP(p.map(([x, y]) => [x, y + 0.3]), 45), P = (x0, y0, x1, y1, r = 0.6) => k.poly(T([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), r)
const barrel = P(8, 6.4, 16, 17.2, 1)

export default function render() {
  return paint([
    k.ink(k.tube(T([[12, 18], [12, 24.4]]), 1.1), 0, { plate: 'A' }),
    k.gold(k.tube(T([[12, 0.6], [12, 7]]), 2.1), { plate: 'A' }),
    k.rose(k.tube(T([[8.8, 0]].concat([[15.2, 0]])), 2.5), { plate: 'A' }),
    k.rose(P(10, 16.4, 14, 19.8, 0.7), { plate: 'K' }),
    k.cream(barrel),
    k.body(k.inter(barrel, P(5, 10.4, 19, 22, 0)), { ow: 0.6 }),
    k.ink(k.tube(T([[8.4, 12.6], [10.4, 12.6]]), 0.8), 0), k.ink(k.tube(T([[8.4, 14.8], [10.4, 14.8]]), 0.8), 0),
    k.rose(k.tube(T([[6.6, 6.4], [17.4, 6.4]]), 2.4), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
