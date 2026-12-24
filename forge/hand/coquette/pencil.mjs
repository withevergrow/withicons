// forge/hand/coquette/pencil.mjs: a plump blush pencil at 45 degrees: ribbon-red eraser, gold ferrule, two fine facets, cream wood and a wine lead
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, 45, 12, 12)
  return paint([
    k.cream(k.poly(R([[12, 25], [8.9, 18], [15.1, 18]]), 0.3), { detail: k.poly(R([[12, 26], [10.6, 21.4], [13.4, 21.4]]), 0) }),
    k.body(k.poly(R([[8.9, 3], [15.1, 3], [15.1, 18.9], [13.5, 18], [12, 18.9], [10.5, 18], [8.9, 18.9]]), 0.25), { detail: k.tube(R([[12, 5]]).concat(R([[12, 18]])), 0.6) }),
    k.satin(k.poly(R([[8.9, -1.4], [15.1, -1.4], [15.1, 2.6], [8.9, 2.6]]), 1.5), { plate: 'K' }),
    k.gold(k.poly(R([[8.6, 1.4], [15.4, 1.4], [15.4, 4.4], [8.6, 4.4]]), 0.4), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
