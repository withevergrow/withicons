// forge/hand/coquette/watermelon.mjs — a juicy half-round slice: rose rind, cream pith, red flesh and wine teardrop seeds
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const h = (y, r) => k.poly([[12 - r, y], ...k.circlePts(12, y, r, 180, 0, 40)], 0.7)
  const seed = (x, y, a) => k.poly(rotP([[x, y - 1.2], [x + 0.62, y + 0.1], [x + 0.45, y + 0.65], [x, y + 0.85], [x - 0.45, y + 0.65], [x - 0.62, y + 0.1]], a, x, y), 0.2)
  return paint([
    k.rose(h(7.6, 10.6), { plate: 'K' }),
    k.cream(h(7.9, 8.9), { ow: 0.01 }),
    k.satin(h(7.9, 7.7), { plate: 'A', ow: 0.01 }),
    k.ink(k.union(seed(7.8, 10.4, 30), seed(12, 10.3, 0), seed(16.2, 10.4, -30), seed(9.9, 13.1, 14), seed(14.1, 13.1, -14)), 0, { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
