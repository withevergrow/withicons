// forge/hand/coquette/fast-forward.mjs: two plump satin triangles pointing on, the front one blush over a rose one
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.poly([[1, 4], [1, 20], [13.6, 12]], 1.6), { plate: 'A' }),
    k.body(k.poly([[10.4, 4], [10.4, 20], [23, 12]], 1.6)),
  ].flat(Infinity).filter(Boolean))
}
