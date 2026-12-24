// forge/hand/coquette/avatar-penguin.mjs — a plump penguin: rose coat, cream heart-shaped face and tummy, gold beak and feet; the old one read as a ghost
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// plain ink bead eyes
const dots = (pts, r = 0.95) => k.fill(k.union(pts.map(([x, y]) => k.disc(x, y, r))), 'ink', { plate: 'A' })

export default function render() {
  return paint([
    k.gold(k.union(k.ellipse(8.8, 21, 2.6, 1.3), k.ellipse(15.2, 21, 2.6, 1.3)), { plate: 'K', ow: 0.45 }),
    k.rose(k.union(k.ellipse(4.7, 14, 1.8, 4.4, 24), k.ellipse(19.3, 14, 1.8, 4.4, -24)), { plate: 'K' }),
    k.rose(k.union(k.disc(12, 9.4, 7), k.ellipse(12, 14, 7.6, 7.2)), { plate: 'K' }),
    k.cream(k.inset(k.grow(k.union(k.ellipse(9.3, 9, 3.2, 3.4), k.ellipse(14.7, 9, 3.2, 3.4), k.ellipse(12, 15.2, 5.3, 4.9)), 0.6), 0.6), { ow: 0.45 }),
    dots([[9.1, 8.7], [14.9, 8.7]]),
    k.gold(k.poly([[10.1, 10.2], [13.9, 10.2], [12, 12.7]], 0.5), { plate: 'K', ow: 0.4 }),
    k.bow(16.8, 4.4, 0.62, 20),
  ].flat(Infinity).filter(Boolean))
}
