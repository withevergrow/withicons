// forge/hand/coquette/shopping-cart.mjs — a blush basket on a gold frame: the frame runs from handle to chassis and the two pearl wheels sit on it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const FRAME = 'M2 3 H3.7 A1 1 0 0 1 4.68 3.8 L7.2 16.4 A1 1 0 0 0 8.2 17.2 H18.8'
const BASKET = [[4.6, 5.4], [22, 5.4], [19.8, 14], [6.4, 14]]

export default function render() {
  return paint([
    k.gold(k.tube(FRAME, 1.7), { plate: 'K' }),
    k.body(k.poly(BASKET, 1.3)),
    k.pearl(9.2, 19.8, 1.9, { plate: 'K' }),
    k.pearl(17.6, 19.8, 1.9, { plate: 'K' }),
    k.heart(13.2, 9.8, 5, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
