// forge/hand/coquette/chevrons-left.mjs — two satin chevrons, the leading one ribbon red (the old hearts muddied the tips)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M19.2 5.6 L12.8 12 L19.2 18.4', 3), { plate: 'A' }),
    k.satin(k.tube('M11 5.6 L4.6 12 L11 18.4', 3), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
