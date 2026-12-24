// forge/hand/coquette/arrow-left-right.mjs — a double-headed satin ribbon with the bow tied at its middle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M7.8 6.4 L2.9 12 L7.8 17.6 M16.2 6.4 L21.1 12 L16.2 17.6 M3.2 12 H20.8', 3), { plate: 'A' }),
    k.bow(12, 11.8, 0.58, 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
