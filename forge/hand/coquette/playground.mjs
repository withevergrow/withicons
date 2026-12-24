// forge/hand/coquette/playground.mjs — a little slide tower: gold ladder posts, a rose roof and a wide blush chute swooping to the ground
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M3.6 8 V21.2 M9.8 8 V21.2', 1.8), { plate: 'K' }),
    k.gold(k.tube('M3.6 14.6 H9.8 M3.6 18 H9.8', 1.5), { plate: 'K', ow: 0.45 }),
    k.body(k.tube('M10.4 11.4 C14.2 11.8 13.2 19.6 18.4 19.6 H21', 3.4)),
    k.fill(k.tube('M11.4 12 C13.6 13.6 13.4 19.8 18.4 19.8 H20.6', 0.8), 'c2'),
    k.satin(k.rr(2, 10, 11, 12.4, 0.9), { plate: 'K' }),
    k.rose(k.poly([[0.8, 7.8], [6.7, 1.8], [12.6, 7.8]], 0.9), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
