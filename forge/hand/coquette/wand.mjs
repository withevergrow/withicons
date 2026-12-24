// forge/hand/coquette/wand.mjs — a fairy wand: gold star, blush stick, a bow at the neck
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.seg(3.6, 20.6, 13, 11.2, 2.7)),
    k.gold(k.poly(k.starPts(15.6, 8.6, 6.8, 3.4, 5, -65), 0.7), { plate: 'A' }),
    k.bow(10.4, 13.8, 0.6, 45),
    k.sparkle(5.6, 7, 2.1, { plate: 'A' }), k.sparkle(19.4, 18.2, 1.7, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
