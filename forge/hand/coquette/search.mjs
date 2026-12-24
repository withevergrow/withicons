// forge/hand/coquette/search.mjs: a gold-rimmed blush lens on a plump rose handle with a gold collar; the bow is tied on the rim, clear of the handle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.seg(17.2, 17.2, 20.4, 20.4, 3.9), { plate: 'K' }),
    k.gold(k.seg(15.4, 15.4, 16.6, 16.6, 2.9), { plate: 'K' }),
    k.gold(k.disc(10.3, 10.3, 8), { plate: 'K' }),
    k.body(k.disc(10.3, 10.3, 5.8), { plate: 'K', ow: 0.5 }),
    k.bow(4.9, 4.6, 0.56, -42),
  ].flat(Infinity).filter(Boolean))
}
