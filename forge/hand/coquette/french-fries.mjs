// forge/hand/coquette/french-fries.mjs — a red carton with a cream heart, packed with two rows of gold fries
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const fry = (x, y, a, w = 2.5) => k.gold(k.poly(rotP([[x - w / 2, y], [x + w / 2, y], [x + w / 2, 16], [x - w / 2, 16]], a, x, 16), 0.45), { ow: 0.5 })
  return paint([
    fry(8.6, 4, -3), fry(12.2, 1.9, 1), fry(15.6, 3.6, 5),
    fry(6.6, 6.4, -9), fry(10.2, 5.2, -3), fry(13.8, 5.6, 3), fry(17.4, 6.6, 9),
    k.satin(k.path('M4 9.4 C3.9 8.7 4.6 8.3 5.2 8.7 C9 11.6 15 11.6 18.8 8.7 C19.4 8.3 20.1 8.7 20 9.4 L18.3 20.6 C18.2 21.5 17.6 22 16.8 22 H7.2 C6.4 22 5.8 21.5 5.7 20.6 Z'), { plate: 'K' }),
    k.cream(k.heartShape(12, 16, 5.4), { ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
