// forge/hand/coquette/activity.mjs — a satin pulse line that ends in one upright heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M2.8 12.8 H6 L9.2 4.4 L13.6 19.6 L15.9 12.8 H18.6', 2.7)),
    k.heart(19.6, 12.6, 5.6, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
