// forge/hand/coquette/air-vent.mjs — a wall air conditioner: blush case, cream louvre, a pearl light and three wavy rose breezes
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union(...[6.2, 12, 17.8].map(x => k.tube(`M${x} 15 C${x - 2} 17 ${x + 2} 19 ${x} 21.4`, 2.1)))),
    k.body(k.rr(1.8, 2.6, 22.2, 12.8, [3, 3, 2, 2])),
    k.cream(k.rr(4.4, 8.4, 19.6, 11.2, 1.2), { ow: 0.5 }),
    k.ink('M6.4 9.8 H17.6', 0.7),
    k.heart(5.8, 5.8, 2.9, 0, { plate: 'K' }),
    k.pearl(18.4, 5.7, 0.85, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
