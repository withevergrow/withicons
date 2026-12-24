// forge/hand/coquette/highlighter.mjs — a fat marker with a gold collar and a red chisel nib laying down its stroke
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const T = p => rotP(p, 42).map(([x, y]) => [x + 1.6, y - 1.6])

export default function render() {
  return paint([
    k.rose(k.pill(2.4, 18.6, 18.6, 21.8), { plate: 'A' }),
    k.satin(k.poly(T([[9.8, 14], [14.2, 14], [14.2, 21.4], [9.8, 18.4]]), 0.5), { plate: 'A' }),
    k.gold(k.poly(T([[8.8, 11.6], [15.2, 11.6], [14.6, 15.8], [9.4, 15.8]]), 0.5), { plate: 'A' }),
    k.body(k.poly(T([[8, 1.8], [16, 1.8], [16, 12.6], [8, 12.6]]), 1.4)),
    k.cream(k.poly(T([[8, 1.8], [16, 1.8], [16, 4.8], [8, 4.8]]), 1.2)),
  ].flat(Infinity).filter(Boolean))
}
