// forge/hand/coquette/ferris-wheel.mjs — a gold ferris wheel with eight satin gondolas and a heart hub on a rose A-frame
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const at = (i, r) => [12 + r * Math.cos((i * 45 - 90) * Math.PI / 180), 9.6 + r * Math.sin((i * 45 - 90) * Math.PI / 180)]
  const cab = ev => k.union([0, 1, 2, 3].map(i => k.disc(...at(2 * i + ev, 7), 1.75)))
  return paint([
    k.rose(k.union(k.tube('M11.4 10 L7.4 21 M12.6 10 L16.6 21', 2.1), k.pill(4.4, 19.8, 19.6, 22.4)), { plate: 'K' }),
    k.gold(k.union(k.ring(12, 9.6, 7, 1.5), ...[0, 1, 2, 3].map(i => k.tube([at(i, 7), at(i + 4, 7)], 1.05))), { ow: 0.4 }),
    k.satin(cab(0), { plate: 'A', ow: 0.5 }),
    k.cream(cab(1), { plate: 'A', ow: 0.5 }),
    k.body(k.disc(12, 9.6, 2.5), { plate: 'A' }),
    k.heart(12, 9.7, 2.7, 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
