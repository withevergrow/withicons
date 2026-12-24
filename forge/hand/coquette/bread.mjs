// forge/hand/coquette/bread.mjs — a sandwich loaf in three-quarter view: golden crust, cream cut face with a heart; the old outline was a blank dome
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const face = k.union(k.rr(3.2, 9, 13.2, 20.6, 1.6), k.rr(2.2, 5, 14.2, 12, 3.4))

export default function render() {
  return paint([
    k.gold(k.union(k.rr(8, 9, 21, 20.6, 1.6), k.rr(8, 5, 22, 12, 3.4)), { plate: 'K' }),
    k.ink('M17 6 Q18 7.6 17.7 9.6 M19.6 6.5 Q20.3 7.8 20 9.4', 0.75),
    k.gold(face, { plate: 'K' }),
    k.cream(k.inset(face, 1.35), { ow: 0.4 }),
    k.heart(8.2, 13, 5, 0),
  ].flat(Infinity).filter(Boolean))
}
