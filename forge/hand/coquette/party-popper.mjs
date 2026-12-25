// forge/hand/coquette/party-popper.mjs — a striped cone bursting with ribbon streamers, a gold star, a heart and pearls
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const cone = k.poly([[1.8, 22.2], [6.6, 8.8], [15.2, 17.4]], 1)

export default function render() {
  return paint([
    k.satin(k.tube('M10 11 C12.6 9.4 9 7 10.6 3', 1.7), { plate: 'A' }),
    k.satin(k.tube('M13 14 C14.6 11.4 17 15 21 13.4', 1.7), { plate: 'A' }),
    k.body(cone, { ow: 0.7 }),
    k.fill(k.inter(k.inset(cone, 0.66), k.union(k.tube([[3.4, 14], [10, 20.6]], 1.7), k.tube([[1, 17.4], [6.6, 23]], 1.6))), 'c3'),
    k.cream(k.ellipse(11, 13, 6.4, 2.3, 45)),
    k.gold(k.star(17.8, 6, 4, 1.9, 0.4), { plate: 'S' }),
    k.heart(14.2, 10.6, 3.6, 12, { plate: 'A' }),
    k.pearl(5.6, 4.8, 1.1, { plate: 'S' }), k.pearl(20.6, 18, 1.1, { plate: 'S' }), k.pearl(14, 2.8, 0.9, { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
