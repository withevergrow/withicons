// forge/hand/coquette/arrow-down-to-line.mjs — one satin ribbon arrow, bow on the tail, landing on a rose bar; the old head and shaft were separate thin tubes
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M12 4.4 V15 M6.4 9.6 L12 15.2 L17.6 9.6', 3), { plate: 'A' }),
    k.rose(k.pill(3.8, 18.6, 20.2, 21.6), { plate: 'K' }),
    k.bow(12, 4, 0.72, 0),
  ].flat(Infinity).filter(Boolean))
}
