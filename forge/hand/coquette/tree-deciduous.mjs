// forge/hand/coquette/tree-deciduous.mjs — a round leafy crown in blush satin on a branching gold trunk, with three heart blossoms
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.disc(12, 6.9, 5), k.disc(6.6, 10.8, 4.6), k.disc(17.4, 10.8, 4.6), k.disc(12, 11.8, 4.4))),
    k.gold(k.union(k.path('M10.7 12.6 H13.3 L13.5 19.4 C13.7 20.6 14.8 21.2 15.8 21.8 H8.2 C9.2 21.2 10.3 20.6 10.5 19.4 Z'), k.disc(12, 12.6, 1.2), k.tube('M11.6 16.4 L8.7 13.2 M12.4 15.2 L15 12.4', 1.5))),
    k.heart(12, 6.4, 3.4, 0),
    k.heart(6.2, 10, 2.7, -14),
    k.heart(17.8, 10, 2.7, 14),
  ].flat(Infinity).filter(Boolean))
}
