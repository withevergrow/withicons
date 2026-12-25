// forge/hand/coquette/disc.mjs — a compact disc: two gleaming light wedges, a rose label ring and a gold hub
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const wedge = (a, b) => k.poly([[12, 12], ...k.circlePts(12, 12, 8.6, a, b)], 0.2)

export default function render() {
  return paint([
    k.body(k.disc(12, 12, 9.8)),
    k.fill(k.cut(k.union(wedge(-72, -38), wedge(108, 142)), k.disc(12, 12, 4.6)), 'edge', { op: 0.85 }),
    k.rose(k.disc(12, 12, 4), { plate: 'A' }),
    k.gold(k.disc(12, 12, 2.3), { plate: 'A', ow: 0.42 }), k.cream(k.disc(12, 12, 1.1), { plate: 'A', ow: 0.35 }),
  ].flat(Infinity).filter(Boolean))
}
