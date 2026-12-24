// forge/hand/coquette/croissant.mjs — a golden croissant: five plump rolled segments curling into two horns; the old one was flat, pale and spidery
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const under = k.ellipse(12, 21.4, 5.6, 5.4)
const roll = (...e) => k.gold(k.cut(k.union(k.ellipse(...e), k.ellipse(24 - e[0], e[1], e[2], e[3], -e[4])), under), { plate: 'K' })

export default function render() {
  return paint([
    roll(4.1, 16, 3, 4.8, -6),
    roll(6.9, 11.8, 4.1, 5.3, -20),
    k.gold(k.cut(k.ellipse(12, 10.4, 5, 6), under), { plate: 'K' }),
    k.ink('M9.6 7.4 Q8.7 9.6 9.2 12 M12.2 6.6 Q11.6 7.8 11.6 9 M5 9.4 Q4.2 11 4.6 13 M19 9.4 Q19.8 11 19.4 13 M2.9 15 Q2.6 16.4 3.1 17.8', 0.7),
  ].flat(Infinity).filter(Boolean))
}
