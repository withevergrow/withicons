// forge/hand/coquette/book.mjs: a closed blush hardback seen from the front: rose spine, cream page block below, a red heart on the cover and a ribbon marker
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.satin(k.poly([[14.2, 18], [17.4, 18], [17.4, 23.6], [15.8, 22.4], [14.2, 23.6]], 0.2), { plate: 'A', ow: 0.5 }),
    k.rose(k.rr(3.4, 1.6, 20.6, 21.8, [2.6, 2, 1.6, 2.6]), { plate: 'K', sheenBias: -14 }),
    k.cream(k.rr(5.6, 14, 20.2, 20.2, [0, 0, 0.6, 1.2]), { ow: 0.5, noShade: true }),
    k.body(k.rr(3.4, 1.6, 20.6, 17.6, [2.6, 2, 1.6, 0.8]), { detail: k.tube('M7.2 2.2 V17', 0.8) }),
    k.heart(13.9, 9.7, 6.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
