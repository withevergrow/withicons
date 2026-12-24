// forge/hand/coquette/ruler.mjs — a blush ruler with crisp graded ticks along its edge and a pearl hanging hole
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const R = p => rotP(p, -45)

export default function render() {
  return paint([
    k.body(k.poly(R([[1.6, 8], [22.4, 8], [22.4, 16], [1.6, 16]]), 1.2)),
    k.ink(k.union([4.4, 7, 9.6, 12.2, 14.8, 17.4].map((x, i) => k.tube(R([[x, 8.4], [x, i % 2 ? 10.6 : 12]]), 1))), 0, { plate: 'A' }),
    k.pearl(...R([[19.8, 12]])[0], 1.2, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
