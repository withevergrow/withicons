// forge/hand/coquette/music-2.mjs — a beamed pair with a solid slanted beam and red note heads, all one weight; the old beam had a slit
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.poly([[6.6, 4.8], [20.6, 2.2], [20.6, 7.2], [6.6, 9.8]], 0.8), k.seg(7.8, 7, 7.8, 18, 2.4), k.seg(19.4, 4.6, 19.4, 15.8, 2.4))),
    k.satin(k.union(k.ellipse(5.6, 18.4, 3.7, 3, -18), k.ellipse(17.2, 16.2, 3.7, 3, -18)), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
