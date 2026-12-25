// forge/hand/coquette/chevrons-up.mjs — two satin chevrons, the leading one ribbon red (the old hearts muddied the tips)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M5.6 19.2 L12 12.8 L18.4 19.2', 3), { plate: 'A' }),
    k.satin(k.tube('M5.6 11 L12 4.6 L18.4 11', 3), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
