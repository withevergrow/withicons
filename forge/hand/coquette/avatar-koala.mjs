// forge/hand/coquette/avatar-koala.mjs — a koala with big cream-fluffed ears and the long oval nose; the old ears were empty rings
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union(k.disc(5.1, 8.8, 4.3), k.disc(18.9, 8.8, 4.3)), { plate: 'K' }),
    k.cream(k.union(k.disc(5.1, 9, 2.5), k.disc(18.9, 9, 2.5)), { ow: 0.4 }),
    k.body(k.ellipse(12, 13.6, 7.7, 7.5)),
    k.fill(k.union(k.disc(8.3, 12.2, 0.95), k.disc(15.7, 12.2, 0.95)), 'ink', { plate: 'A' }),
    k.satin(k.ellipse(12, 14.1, 1.75, 2.6), { plate: 'K', ow: 0.45 }),
    k.ink('M10.4 18.3 Q12 19.4 13.6 18.3', 0.8),
    k.bow(12, 6, 0.64, 0),
  ].flat(Infinity).filter(Boolean))
}
