// forge/hand/coquette/bed.mjs — a made bed: rose head and foot, a plump pillow, a blush duvet folded back over lace
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union(k.rr(1.8, 4.4, 4.8, 20.8, 1.4), k.rr(19.6, 9.8, 22.4, 20.8, 1.4)), { plate: 'K' }),
    k.cream(k.rr(4.2, 12.6, 20.2, 18, 0.6)),
    k.cream(k.rr(4.8, 8.4, 11.2, 13.2, 1.9), { plate: 'A' }),
    k.lace('M10.6 17.6 H19', 0.8, { eyelets: false }),
    k.body(k.path('M9.6 17.6 V13.2 C9.6 11.2 10.8 10.2 12.6 10.2 H18.4 A2 2 0 0 1 20.4 12.2 V17.6 Z')),
    k.cream(k.rr(9, 9.6, 12.2, 17.8, 1.3), { ow: 0.55 }),
    k.bow(3.4, 4.6, 0.5, -10),
  ].flat(Infinity).filter(Boolean))
}
