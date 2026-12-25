// forge/hand/coquette/heart-handshake.mjs: one heart made of two clasped hands: a rose hand over a blush hand, its fingers
// tucked along the lower edge, with a small satin bow on the shoulder of the heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const HEART = k.heartShape(11.7, 12.7, 20.6)
// the upper hand: from the notch down to the thumb tip, back up over the grip, out to the right edge
const OVER = 'M11.7 5 L7.7 10.1 C6.5 11.6 7 13.3 8.4 13.9 C9.6 14.4 10.8 14 11.7 13.1 L13.3 11.5 C14.2 10.7 15.4 10.7 16.3 11.4 L23.5 16.8 L25 0 H11.7 Z'
// soft fingertips along the lower right edge (the heart keeps its point), and the creases between them
const TIPS = [[17.55, 15.05], [15.3, 17.15]]
const HANDS = k.union(HEART, TIPS.map(([x, y]) => k.seg(x - 2, y - 2, x, y, 3.2)))
const CREASES = 'M14.3 13.8 L16.75 16.25 M12.1 15.9 L14.5 18.3'

export default function render() {
  return paint([
    k.body(HANDS),
    k.rose(k.inter(HEART, k.path(OVER)), { plate: 'A' }),
    k.ink(CREASES, 0.9),
    k.bow(18.6, 5.1, 0.62, 22),
  ].flat(Infinity).filter(Boolean))
}
