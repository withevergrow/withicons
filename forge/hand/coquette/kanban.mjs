// forge/hand/coquette/kanban.mjs: a blush board with three cream columns of different heights, stacked with rose cards and one ribbon-red one
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const lane = (x, n, mats) => mats.map((m, i) => m(k.rr(x + 0.9, 8.1 + i * 3.4, x + 4.2, 10.7 + i * 3.4, 0.7), { plate: 'A', ow: 0.42 }))
  return paint([
    k.body(k.rr(1.8, 3, 22.2, 21, 2.6)),
    k.fill(k.pill(4.2, 4.7, 10, 5.9), 'c2'),
    k.cream(k.union(k.rr(3.5, 7, 8.6, 19, 1), k.rr(9.45, 7, 14.55, 19, 1), k.rr(15.4, 7, 20.5, 19, 1)), { ow: 0.45, noShade: true, sheenBias: -14 }),
    lane(3.5, 3, [k.rose, k.rose, k.rose]),
    lane(9.45, 2, [k.satin, k.rose]),
    lane(15.4, 1, [k.rose]),
  ].flat(Infinity).filter(Boolean))
}
