// forge/hand/coquette/cookie.mjs — a golden cookie with a two-tooth bite, ribbon-red chips and one heart chip
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.cut(k.disc(12, 12.2, 9.8), k.disc(17.2, 3, 2.7), k.disc(21.2, 6.6, 2.9)), { plate: 'K' }),
    k.satin(k.union(k.ellipse(8, 8, 1.5, 1.2, -20), k.ellipse(6.6, 14, 1.3, 1.5, 10), k.ellipse(12, 18, 1.5, 1.2, 15), k.ellipse(17.4, 14.4, 1.3, 1.5, -15), k.disc(13.4, 7, 0.9)), { plate: 'K', ow: 0.42 }),
    k.heart(12, 12.6, 4.6, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
