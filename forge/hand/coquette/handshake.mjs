// forge/hand/coquette/handshake.mjs: a warm, soft clasp: a blush hand from the left, a rose hand from the right whose four
// plump fingers wrap round it, the blush thumb resting on top, and two satin cuffs
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const LEFT = 'M4.6 8.2 C7 6.6 9.6 6 12 6.8 L15.6 9 L13.6 17 L9.4 17.6 C7 16.6 5 15.4 3.2 13.4 Z'
const RIGHT = 'M19.6 7.6 C17 6.4 14.4 6.2 12.4 7.4 C10.4 8.8 9 10.8 8.4 12.8 L13.4 19 C16 18.6 18.6 16.8 20.8 14 Z'
const FINGERS = [[7.2, 14.1], [9.1, 15.9], [11.2, 17.3], [13.5, 18.1]]

export default function render() {
  return paint([
    k.body(k.path(LEFT)),
    k.rose(k.path(RIGHT), { plate: 'A' }),
    FINGERS.map(([x, y]) => k.rose(k.seg(x + 1.6, y - 1.8, x - 0.4, y + 0.5, 3), { plate: 'A', ow: 0.6 })),
    k.body(k.tube('M8.6 8.4 C10.6 7.6 12.4 8.2 14.6 10.2', 3), { ow: 0.7 }),
    k.satin(k.poly([[1, 13.2], [4, 5.9], [6.9, 7.1], [4, 14.6]], 0.7)),
    k.satin(k.poly([[23, 13.2], [20, 5.9], [17.1, 7.1], [20, 14.6]], 0.7), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
