// forge/hand/coquette/arrow-left-to-line.mjs — one satin ribbon arrow, bow on the tail, running back to a rose bar
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M19.4 12 H9 M14.2 6.4 L8.6 12 L14.2 17.6', 3), { plate: 'A' }),
    k.rose(k.pill(2.2, 3.8, 5.2, 20.2), { plate: 'K' }),
    k.bow(19.6, 12, 0.72, 0),
  ].flat(Infinity).filter(Boolean))
}
