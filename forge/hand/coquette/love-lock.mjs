// forge/hand/coquette/love-lock.mjs: a heart padlock: gold shackle, blush satin body, a gold heart plate with a real keyhole
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.gold(k.tube('M7.8 10 V6.6 A4.2 4.2 0 0 1 16.2 6.6 V10', 2.5)),
    k.body(k.heartShape(12, 14.2, 18.4)),
    k.gold(k.heartShape(12, 14, 9), { plate: 'K' }), k.ink(k.union(k.disc(12, 12.8, 1.35), k.poly([[11.6, 13], [12.4, 13], [13, 16.2], [11, 16.2]], 0.15)), 0),
    k.bow(16.4, 7, 0.55, 22),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
