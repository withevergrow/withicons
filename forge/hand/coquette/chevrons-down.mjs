// forge/hand/coquette/chevrons-down.mjs — two satin chevrons, the leading one ribbon red (the old hearts muddied the tips)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.satin(k.tube('M5.6 13 L12 19.4 L18.4 13', 3), { plate: 'A' }),
    k.body(k.tube('M5.6 4.8 L12 11.2 L18.4 4.8', 3)),
  ].flat(Infinity).filter(Boolean))
}
