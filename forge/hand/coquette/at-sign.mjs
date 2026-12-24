// forge/hand/coquette/at-sign.mjs: one smooth satin ribbon curling round a ribbon-red heart instead of an empty eye
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M16.1 8.2 V13.6 A2.75 2.75 0 0 0 21.6 13.6 V12 A9.6 9.6 0 1 0 17.6 19.8', 2.6)),
    k.body(k.ring(12, 12, 4.1, 2.6)),
    k.heart(12, 12.2, 3.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
