// forge/hand/coquette/rewind.mjs: two plump satin triangles pointing back, the front one blush over a rose one
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.poly([[23, 4], [23, 20], [10.4, 12]], 1.6), { plate: 'K' }),
    k.body(k.poly([[13.6, 4], [13.6, 20], [1, 12]], 1.6)),
  ].flat(Infinity).filter(Boolean))
}
