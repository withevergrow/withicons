// forge/hand/coquette/move.mjs: four slim satin arrows leaving a red heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const arm = d => k.tube(d, 2.5)
  return paint([
    k.body(k.union(arm('M12 3.4 V20.6 M3.4 12 H20.6'), arm('M8.7 5.7 L12 2.5 L15.3 5.7'), arm('M8.7 18.3 L12 21.5 L15.3 18.3'), arm('M5.7 8.7 L2.5 12 L5.7 15.3'), arm('M18.3 8.7 L21.5 12 L18.3 15.3'))),
    k.fill(k.heartShape(12, 12.3, 2.9), 'c3'),
  ].flat(Infinity).filter(Boolean))
}
