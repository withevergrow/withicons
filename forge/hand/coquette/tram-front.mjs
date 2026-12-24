// forge/hand/coquette/tram-front.mjs — a city tram head-on: gold pantograph, cream destination sign, a wide split windscreen, a red heart band and pearl headlights
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const b = k.rr(4, 5, 20, 20, [4.4, 4.4, 2.4, 2.4])
  return paint([
    k.gold(k.union(k.tube('M12 5.8 L9.4 3.8 L12 1.9 L14.6 3.8 Z', 1), k.pill(7.4, 0.9, 16.6, 2.5)), { plate: 'K' }),
    k.gold(k.tube('M7.4 19.4 L5 22.6 M16.6 19.4 L19 22.6', 2), { plate: 'K' }),
    k.body(b),
    k.cream(k.pill(8.6, 6.1, 15.4, 8.1), { ow: 0.45 }),
    k.cream(k.rr(6, 9, 18, 14, 1.3), { ow: 0.5 }),
    k.ink('M12 9.4 V13.6', 0.8),
    k.satin(k.inter(k.inset(b, 0.6), k.rect(3, 15.2, 21, 16.2)), { plate: 'K', flat: true, flatRole: 'c3' }),
    k.rose(k.pill(3.2, 18.6, 20.8, 20.9), { plate: 'K' }),
    k.pearl(7.2, 17, 1.05, { plate: 'K' }), k.pearl(16.8, 17, 1.05, { plate: 'K' }),
    k.heart(12, 16.3, 3.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
