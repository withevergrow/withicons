// forge/hand/coquette/thandai.mjs — a tall tumbler of thandai seen from just above: rose petal and pistachio on the cream, a pearl band, a gold foot
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const CUP = k.poly([[4.8, 5.4], [19.2, 5.4], [16.6, 21.6], [7.4, 21.6]], 0.8)

export default function render() {
  return paint([
    k.body(CUP),
    k.pearls('M7.4 13.2 Q12 14.8 16.6 13.2', 0.8, { plate: 'K' }),
    k.gold(k.pill(6.4, 19.6, 17.6, 22.2), { plate: 'K' }),
    k.gold(k.ellipse(12, 5.4, 7.9, 3.4), { plate: 'K' }),
    k.cream(k.ellipse(12, 5.5, 6.5, 2.3), { ow: 0.45 }),
    k.rose(k.union(k.ellipse(8.4, 5.3, 1.6, 0.85, -20), k.ellipse(15.7, 5.7, 1.6, 0.85, 24)), { ow: 0.4 }),
    k.heart(12, 5.3, 3.6, 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
