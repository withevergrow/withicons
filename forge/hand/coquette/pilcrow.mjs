// forge/hand/coquette/pilcrow.mjs — one clean paragraph mark with a red heart in its bowl (the old bow hid the stems)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.rr(15.2, 3.4, 18, 21.4, [0, 0, 1.4, 1.4]), { plate: 'A' }),
    k.body(k.union(k.disc(9.2, 8.6, 6), k.rr(9.2, 2.6, 20.2, 5.4, 1.4), k.rect(9.2, 2.6, 13.2, 14.6), k.rr(10.4, 2.6, 13.2, 21.4, [0, 0, 1.4, 1.4]))),
    k.heart(8.6, 8.9, 5, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
