// forge/hand/coquette/clover.mjs — the lucky four-leaf clover: four heart leaves on the diagonals with rose veins, a gold stem
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const at = (a, d) => [12 + d * Math.sin(a * Math.PI / 180), 10.2 - d * Math.cos(a * Math.PI / 180)]
const LEAVES = [45, 135, 225, 315]

export default function render() {
  return paint([
    k.gold(k.tube('M12 10.4 C12.2 14.8 13 18.6 15.4 21.4', 1.9), { plate: 'K' }),
    LEAVES.map(a => k.body(k.heartShape(...at(a, 5), 9.8, a))),
    k.ink(k.union(LEAVES.map(a => k.seg(...at(a, 1.4), ...at(a, 5.4), 0.7))), 0),
  ].flat(Infinity).filter(Boolean))
}
