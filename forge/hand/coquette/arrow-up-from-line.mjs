// forge/hand/coquette/arrow-up-from-line.mjs — the ribbon arrow lifting off its rose bar, bow on the tail; matches its three siblings
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M12 14.6 V4.4 M6.4 9.6 L12 4 L17.6 9.6', 3), { plate: 'A' }),
    k.rose(k.pill(3.8, 18.8, 20.2, 21.8), { plate: 'K' }),
    k.bow(12, 14.4, 0.66, 0),
  ].flat(Infinity).filter(Boolean))
}
