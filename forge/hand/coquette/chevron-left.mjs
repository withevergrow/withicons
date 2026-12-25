// forge/hand/coquette/chevron-left.mjs: a plump satin ribbon chevron with one upright heart charm sewn on its elbow
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M15.8 4.6 L8.4 12 L15.8 19.4', 4.2)),
    k.fill(k.heartShape(8.7, 12.2, 2.9), 'c3'),
  ].flat(Infinity).filter(Boolean))
}
