// forge/hand/coquette/hot-dog.mjs — a plump sausage longer than its soft bun, a gold mustard squiggle running along it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const T = p => rotP(p, -24, 12, 12), S = (d, r = 0) => k.poly(T(parsePath(d)[0].pts), r)
const wave = Array.from({ length: 49 }, (_, i) => [4 + i / 3, 9.7 + 0.95 * Math.sin(i / 48 * Math.PI * 7)])

export default function render() {
  return paint([
    k.body(S('M6 5 H18 A3.6 3.6 0 0 1 21.6 8.6 V11 H2.4 V8.6 A3.6 3.6 0 0 1 6 5 Z')),
    k.satin(k.seg(...T([[3.6, 10.6], [20.4, 10.6]]).flat(), 6), { plate: 'A' }),
    k.gold(k.tube(T(wave), 1.5), { plate: 'A', ow: 0.4 }),
    k.body(S('M4.4 12.6 H19.6 A2 2 0 0 1 21.6 14.6 C21.6 17.8 19.6 19.6 17 19.6 H7 C4.4 19.6 2.4 17.8 2.4 14.6 A2 2 0 0 1 4.4 12.6 Z')),
  ].flat(Infinity).filter(Boolean))
}
