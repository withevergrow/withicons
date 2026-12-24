// forge/hand/coquette/more-vertical.mjs: three big pearls in a column
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.pearl(12, 4.8, 2.7, { plate: 'K', ow: 0.6 }), k.pearl(12, 12, 2.7, { plate: 'K', ow: 0.6 }), k.pearl(12, 19.2, 2.7, { plate: 'K', ow: 0.6 }),
  ].flat(Infinity).filter(Boolean))
}
