// forge/hand/coquette/grip-horizontal.mjs — six satin buttons in two rows, big enough to weigh the same as their siblings
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union([5, 12, 19].flatMap(x => [8.4, 15.6].map(y => k.disc(x, y, 2.15)))), { ow: 0.55 }),
  ].flat(Infinity).filter(Boolean))
}
