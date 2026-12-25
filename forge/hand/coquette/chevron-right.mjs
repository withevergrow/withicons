// forge/hand/coquette/chevron-right.mjs: a plump satin ribbon chevron with one upright heart charm sewn on its elbow
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M8.2 4.6 L15.6 12 L8.2 19.4', 4.2)),
    k.fill(k.heartShape(15.3, 12.2, 2.9), 'c3'),
  ].flat(Infinity).filter(Boolean))
}
