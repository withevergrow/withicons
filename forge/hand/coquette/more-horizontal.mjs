// forge/hand/coquette/more-horizontal.mjs: three big pearls in a row
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.pearl(4.8, 12, 2.7, { plate: 'K', ow: 0.6 }), k.pearl(12, 12, 2.7, { plate: 'K', ow: 0.6 }), k.pearl(19.2, 12, 2.7, { plate: 'K', ow: 0.6 }),
  ].flat(Infinity).filter(Boolean))
}
