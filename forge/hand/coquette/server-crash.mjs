// forge/hand/coquette/server-crash.mjs — the server pair struck by one clean ribbon-red bolt, warning lights on
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const Z = p => p.map(([x, y]) => [15.4 + (x - 12) * 0.68, 12 + (y - 12) * 0.76])

export default function render() {
  return paint([
    k.body(k.union(k.rr(2.4, 2.4, 21.6, 10.8, 2.2), k.rr(2.4, 13, 21.6, 21.4, 2.2))),
    k.satin(k.union(k.disc(6, 6.6, 1.2), k.disc(6, 17.2, 1.2)), { plate: 'K', ow: 0.4 }),
    k.fill(k.tube('M9.2 6.6 H11.6 M9.2 17.2 H11.6', 1.3), 'c2'),
    k.satin(k.poly(Z([[14.6, 0.4], [4.6, 14], [11, 14], [9.4, 23.6], [19.8, 9.6], [13.2, 9.6]]), 0.7), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
