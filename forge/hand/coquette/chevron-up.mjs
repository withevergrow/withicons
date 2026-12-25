// forge/hand/coquette/chevron-up.mjs: a plump satin ribbon chevron with one upright heart charm sewn on its elbow
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M4.6 15.8 L12 8.4 L19.4 15.8', 4.2)),
    k.fill(k.heartShape(12, 8.9, 2.9), 'c3'),
  ].flat(Infinity).filter(Boolean))
}
