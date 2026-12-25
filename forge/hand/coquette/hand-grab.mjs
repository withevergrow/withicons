// forge/hand/coquette/hand-grab.mjs — a closed grabbing hand: four curled blush fingers, the thumb across them and a rose cuff with pearls
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(5.2, 8, 19.2, 19.4, 4)),
    k.body(k.pill(15.4, 5, 19.2, 13.4)),
    k.body(k.pill(12, 3.3, 15.8, 13)),
    k.body(k.pill(8.6, 3, 12.4, 13)),
    k.body(k.pill(5.2, 4.4, 9, 13.4)),
    k.body(k.tube('M5.9 12.2 C6 14.6 8 15.2 13.4 14.4', 3.9)),
    k.rose(k.rr(6.4, 17.8, 17.8, 21.8, 1.5), { plate: 'K' }),
    k.pearls('M8.6 19.8 H15.8', 0.72, { step: 1.8, plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
