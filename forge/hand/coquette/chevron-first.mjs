// forge/hand/coquette/chevron-first.mjs — a blush chevron against a ribbon-red stop bar
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M18 5.6 L11.6 12 L18 18.4', 3)),
    k.satin(k.tube('M6 5.4 V18.6', 2.8), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
