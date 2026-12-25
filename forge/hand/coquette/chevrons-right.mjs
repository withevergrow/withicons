// forge/hand/coquette/chevrons-right.mjs — two satin chevrons, the leading one ribbon red (the old hearts muddied the tips)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M4.8 5.6 L11.2 12 L4.8 18.4', 3), { plate: 'A' }),
    k.satin(k.tube('M13 5.6 L19.4 12 L13 18.4', 3), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
