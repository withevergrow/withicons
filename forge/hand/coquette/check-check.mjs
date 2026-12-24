// forge/hand/coquette/check-check.mjs — two clean satin ticks, the second tucked behind the first
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.tube('M10.6 15.6 L12.4 17.4 L21.4 6.8', 2.8), { plate: 'A' }),
    k.body(k.tube('M2.6 12.6 L7.4 17.4 L16.4 6.8', 2.8)),
  ].flat(Infinity).filter(Boolean))
}
