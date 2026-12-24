// forge/hand/coquette/plane-landing.mjs — the plane-takeoff airliner nose-down on approach, wheels out, over a rose runway
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const T = p => rotP(p, 17, 12, 10).map(([x, y]) => [x - 0.2, y - 0.6]), D = d => T(parsePath(d)[0].pts)

export default function render() {
  return paint([
    k.rose(k.pill(2, 19.4, 22, 22), { plate: 'A' }),
    k.rose(k.poly(T([[14.6, 9], [11, 9], [8.6, 3.8], [10.8, 3.8]]), 0.6), { plate: 'K' }),
    k.gold(k.tube(T([[17.2, 13], [17.2, 15.6]]), 1.2), { plate: 'K' }),
    k.pearl(...T([[17.2, 16]])[0], 1.15, { plate: 'K' }),
    k.body(k.poly(D('M22 11.4 C22 9 19.4 8 16.8 8 H7 L4.4 3.6 H1.8 L2.4 11 C2.6 12.8 3.8 14 5.6 14 H18.6 C20.6 14 22 13 22 11.4 Z'), 0.5)),
    k.cream(k.poly(D('M18 8.6 C19.8 9 21 9.8 21.3 10.8 H17.6 Z'), 0.3), { ow: 0.45 }),
    [14.8, 12.2, 9.6, 7].map(x => k.pearl(...T([[x, 10.2]])[0], 0.7, { plate: 'K' })),
    k.rose(k.poly(T([[14.4, 12], [10, 12], [5.8, 17.6], [8.6, 17.6]]), 0.7), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
