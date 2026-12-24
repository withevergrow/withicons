// forge/hand/coquette/list.mjs — three ribbon-red heart bullets and satin rows (the old pearls sat on stray red dots)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    [5.4, 12, 18.6].map(y => k.heart(4.6, y, 4.8, 0, { plate: 'A' })),
    k.body(k.union([5.4, 12, 18.6].map(y => k.tube(`M10.4 ${y} H20.4`, 2.8)))),
  ].flat(Infinity).filter(Boolean))
}
