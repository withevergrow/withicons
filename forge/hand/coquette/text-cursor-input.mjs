// forge/hand/coquette/text-cursor-input.mjs — a whole text field with a ribbon-red I-beam standing in it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(1.8, 6.4, 22.2, 17.6, 2.4)),
    k.cream(k.rr(3.7, 8.3, 20.3, 15.7, 1.1), { ow: 0.45 }),
    k.fill(k.tube('M6.4 12 H10.6', 1.6), 'c2', { plate: 'A' }),
    k.satin(k.tube('M12.4 3.4 C13.8 3.4 14.8 3.9 14.8 5 V19 C14.8 20.1 13.8 20.6 12.4 20.6 M17.2 3.4 C15.8 3.4 14.8 3.9 14.8 5 M14.8 19 C14.8 20.1 15.8 20.6 17.2 20.6', 1.9), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
