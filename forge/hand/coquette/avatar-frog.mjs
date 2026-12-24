// forge/hand/coquette/avatar-frog.mjs — a wide smiling frog with bright round eyes standing proud of the head; the old lids made it grumpy
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// round the inner corners where joined shapes meet
const soft = (f, r = 0.8) => k.inset(k.grow(f, r), r)

// plain ink bead eyes
const dots = (pts, r = 0.95) => k.fill(k.union(pts.map(([x, y]) => k.disc(x, y, r))), 'ink', { plate: 'A' })

export default function render() {
  return paint([
    k.body(soft(k.union(k.ellipse(12, 14.4, 9.6, 6.9), k.disc(6.9, 7.8, 3.8), k.disc(17.1, 7.8, 3.8)), 0.7)),
    k.cream(k.union(k.disc(6.9, 7.8, 2.45), k.disc(17.1, 7.8, 2.45)), { ow: 0.45 }),
    dots([[7.2, 8], [16.8, 8]], 1.35),
    k.fill(k.union(k.disc(6.7, 7.5, 0.45), k.disc(16.3, 7.5, 0.45)), 'edge', { plate: 'A' }),
    k.fill(k.union(k.disc(10.8, 12.5, 0.4), k.disc(13.2, 12.5, 0.4)), 'ink'),
    k.ink('M6.8 14.6 Q12 19.8 17.2 14.6', 1),
    k.bow(12, 8.2, 0.55, 0),
  ].flat(Infinity).filter(Boolean))
}
