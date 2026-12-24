// forge/hand/coquette/phone-off.mjs — the handset turned the other way, so the ribbon-red slash crosses its grip instead of hiding along it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { slash } from '../../styles/_coquette-family.mjs'

const HANDSET = 'M3 5 A2 2 0 0 1 5 3 H8 A1.5 1.5 0 0 1 9.5 4.5 V6 C9.5 7.25 8.5 7.25 8.5 8.5 A7 7 0 0 0 15.5 15.5 C16.75 15.5 16.75 14.5 18 14.5 H19.5 A1.5 1.5 0 0 1 21 16 V19 A2 2 0 0 1 19 21 A16 16 0 0 1 3 5 Z'

export default function render() {
  return paint([
    k.body(k.mirrorX(k.grow(k.path(HANDSET), 0.9), 12)),
    slash(k),
  ].flat(Infinity).filter(Boolean))
}
