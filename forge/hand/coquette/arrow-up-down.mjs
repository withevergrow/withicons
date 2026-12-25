// forge/hand/coquette/arrow-up-down.mjs — a double-headed satin ribbon with the bow tied at its middle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M6.4 7.8 L12 2.9 L17.6 7.8 M6.4 16.2 L12 21.1 L17.6 16.2 M12 3.2 V20.8', 3), { plate: 'A' }),
    k.bow(12, 11.6, 0.62, 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
