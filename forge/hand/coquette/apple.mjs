// forge/hand/coquette/apple.mjs — a glossy ribbon-red apple with a real cleft and base, gold stem, one blush leaf and a heart-shaped gleam
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M12 8.4 C12 6 12.6 4.2 13.8 2.8', 1.7), { plate: 'K' }),
    k.satin(k.path('M12 7.8 C10.4 6.6 8.6 6 7 6.2 C4 6.6 2.6 9.4 2.6 12.4 C2.6 17 5.6 21.8 8.8 21.8 C10 21.8 10.8 21.2 12 21.2 C13.2 21.2 14 21.8 15.2 21.8 C18.4 21.8 21.4 17 21.4 12.4 C21.4 9.4 20 6.6 17 6.2 C15.4 6 13.6 6.6 12 7.8 Z'), { plate: 'K' }),
    k.body(k.path('M11 6 C7.6 6.4 5 4.8 4.6 1.8 C8 1.4 10.8 2.8 11 6 Z'), { plate: 'A' }),
    k.ink('M6.4 3 C7.6 3.6 8.6 4.2 9.4 5', 0.6, { plate: 'A' }),
    k.fill(k.heartShape(7.4, 11, 3.2, -14), 'tint'),
  ].flat(Infinity).filter(Boolean))
}
