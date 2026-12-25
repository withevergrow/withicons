// forge/hand/coquette/person-standing.mjs — one smooth standing figure with a small hair bow; the old limbs were loose sticks
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// round the inner corners where joined shapes meet
const soft = (f, r = 0.8) => k.inset(k.grow(f, r), r)

export default function render() {
  return paint([
    k.body(soft(k.union(k.rr(9.2, 8.4, 14.8, 15.4, 2.2), k.tube('M10.6 9.8 L7 14.8', 2.5), k.tube('M13.4 9.8 L17 14.8', 2.5), k.seg(10.8, 14, 10.2, 21, 2.7), k.seg(13.2, 14, 13.8, 21, 2.7)), 0.4)),
    k.body(k.disc(12, 4.3, 3.1), { plate: 'A' }),
    k.bow(14.5, 2.4, 0.48, 22, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
