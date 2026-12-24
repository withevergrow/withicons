// forge/hand/coquette/mountain-snow.mjs — two satin peaks under deep cream snow caps; the old caps were a pencil scribble
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const front = k.poly([[0.8, 20.6], [9, 3.4], [17.4, 20.6]], 1), back = k.poly([[8.6, 20.6], [16.4, 8.2], [23.2, 20.6]], 1)

export default function render() {
  return paint([
    k.rose(back, { plate: 'K' }),
    k.cream(k.inter(back, k.poly([[10, 4], [22, 4], [22, 13], [18.6, 13], [17.4, 14.6], [16.2, 12.8], [14.6, 14.4], [10, 13]], 0.2)), { plate: 'A', ow: 0.45 }),
    k.body(front),
    k.cream(k.inter(front, k.poly([[2, 1], [16, 1], [16, 10], [13, 10], [11.2, 12.8], [9.2, 10.4], [7.2, 12.8], [5.6, 10.6], [2, 10.6]], 0.2)), { plate: 'A', ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
