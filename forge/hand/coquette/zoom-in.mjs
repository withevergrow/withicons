// forge/hand/coquette/zoom-in.mjs: the search lens with a bold ribbon-red plus in the glass
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.seg(17.2, 17.2, 20.4, 20.4, 3.9), { plate: 'K' }),
    k.gold(k.seg(15.4, 15.4, 16.6, 16.6, 2.9), { plate: 'K' }),
    k.gold(k.disc(10.3, 10.3, 8), { plate: 'K' }),
    k.body(k.disc(10.3, 10.3, 5.8), { plate: 'K', ow: 0.5 }),
    k.satin(k.tube('M10.3 7.4 V13.2 M7.4 10.3 H13.2', 2.3), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
