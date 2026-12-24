// forge/hand/coquette/avatar-tiger.mjs — a tiger cub with tapered brow and cheek stripes, cream muzzle and heart nose; the old stripes were bars floating on the edge
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const flip = pts => pts.map(([x, y]) => [24 - x, y])
const head = k.ellipse(12, 13.2, 9.2, 8.1)
const stripes = [[[8, 3.6], [9.8, 3.6], [9.9, 8.6]], [[2, 10.6], [2, 12.6], [6.1, 12.6]], [[2.4, 14.8], [3.6, 17.2], [6.6, 15.3]]]

export default function render() {
  return paint([
    k.rose(k.union(k.disc(5.4, 6.6, 3.1), k.disc(18.6, 6.6, 3.1)), { plate: 'K' }),
    k.cream(k.union(k.disc(5.4, 6.6, 1.5), k.disc(18.6, 6.6, 1.5)), { ow: 0.35 }),
    k.body(head),
    k.fill(k.inter(k.union(k.poly([[11, 4], [13, 4], [12, 9.4]], 0), stripes.map(s => [k.poly(s, 0), k.poly(flip(s), 0)])), k.inset(head, 0.4)), 'ink'),
    k.fill(k.union(k.disc(8.5, 12.6, 0.98), k.disc(15.5, 12.6, 0.98)), 'ink', { plate: 'A' }),
    k.cream(k.union(k.ellipse(10, 17, 2.6, 2.2), k.ellipse(14, 17, 2.6, 2.2)), { ow: 0.42 }),
    k.heart(12, 15.5, 3, 0, { plate: 'K', ow: 0.38 }),
  ].flat(Infinity).filter(Boolean))
}
