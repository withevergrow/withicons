// forge/hand/coquette/avatar-bunny.mjs — a round bunny with tall rose-lined ears, a heart nose and a bow tied at one ear; the old head was small and its bow hid the ears
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.ellipse(8.3, 6.6, 2.7, 5.4, -10), k.ellipse(15.7, 6.6, 2.7, 5.4, 10)), { plate: 'A' }),
    k.rose(k.union(k.ellipse(8.3, 6.6, 1.25, 3.7, -10), k.ellipse(15.7, 6.6, 1.25, 3.7, 10)), { ow: 0.35 }),
    k.body(k.ellipse(12, 15, 8, 6.7)),
    k.fill(k.union(k.disc(8.7, 14.4, 0.95), k.disc(15.3, 14.4, 0.95)), 'ink'),
    k.ink('M10.2 17.9 Q11.2 19 12 17.7 Q12.8 19 13.8 17.9', 0.75),
    k.heart(12, 16.3, 2.7, 0, { plate: 'K', ow: 0.35 }),
    k.bow(16.6, 9.9, 0.62, 16),
  ].flat(Infinity).filter(Boolean))
}
