// forge/hand/coquette/ban.mjs: a bold ribbon-red satin prohibition sign, ring and bar in one piece
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.satin(k.union(k.ring(12, 12, 8, 3.4), k.seg(6.4, 6.4, 17.6, 17.6, 3.2)), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
