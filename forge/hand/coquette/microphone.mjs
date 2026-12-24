// forge/hand/coquette/microphone.mjs: a studio microphone: blush capsule with a gold band and grille lines, gold cradle, rose foot, a bow tied on the stem
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.union(k.tube('M5 10.8 A7 7 0 0 0 19 10.8', 2.1), k.tube('M12 17.8 V20.6', 2.1)), { plate: 'A' }),
    k.rose(k.pill(7.4, 19.9, 16.6, 22.7), { plate: 'K' }),
    k.body(k.pill(8.2, 1.4, 15.8, 15), { detail: k.tube('M10.6 5.2 H13.4 M10.6 7.4 H13.4', 0.8) }),
    k.gold(k.inter(k.pill(8.2, 1.4, 15.8, 15), k.rect(7, 9.2, 17, 11.4)), { plate: 'K', ow: 0.5 }),
    k.bow(12, 18.4, 0.5, 0),
  ].flat(Infinity).filter(Boolean))
}
