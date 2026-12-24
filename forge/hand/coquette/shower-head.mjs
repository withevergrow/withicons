// forge/hand/coquette/shower-head.mjs — a rain shower: gold wall pipe, a wide blush dome with a rose rim, and falling rose drops
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const drop = (x, y, s = 1) => k.path(`M${x} ${y - 2.1 * s} C${x + 0.5 * s} ${y - 1 * s} ${x + 1.3 * s} ${y - 0.3 * s} ${x + 1.3 * s} ${y + 0.6 * s} A${1.3 * s} ${1.3 * s} 0 0 1 ${x - 1.3 * s} ${y + 0.6 * s} C${x - 1.3 * s} ${y - 0.3 * s} ${x - 0.5 * s} ${y - 1 * s} ${x} ${y - 2.1 * s} Z`)
  return paint([
    k.gold(k.union(k.tube('M2.8 3.6 H10.4 A2.2 2.2 0 0 1 12.6 5.8 V8', 2.2), k.pill(1.6, 1.4, 3.8, 5.8))),
    k.body(k.path('M4.8 12.8 C4.8 9 8 6.7 12.6 6.7 C17.2 6.7 20.4 9 20.4 12.8 Z')),
    k.rose(k.pill(3.7, 11.4, 21.5, 14), { plate: 'K' }),
    k.rose(k.union(drop(7, 17.6), drop(12.6, 17.6), drop(18.2, 17.6), drop(9.8, 21.4, 0.85), drop(15.4, 21.4, 0.85)), { plate: 'S', ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
