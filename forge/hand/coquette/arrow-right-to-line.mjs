// forge/hand/coquette/arrow-right-to-line.mjs — one satin ribbon arrow, bow on the tail, running up to a rose bar
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M4.6 12 H15 M9.8 6.4 L15.4 12 L9.8 17.6', 3), { plate: 'A' }),
    k.rose(k.pill(18.8, 3.8, 21.8, 20.2), { plate: 'K' }),
    k.bow(4.4, 12, 0.72, 0),
  ].flat(Infinity).filter(Boolean))
}
