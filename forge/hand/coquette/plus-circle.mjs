// forge/hand/coquette/plus-circle.mjs: a blush satin button with a ribbon-red plus and a bow on its rim, one family with minus, x and check
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.disc(12, 12.2, 9.6)),
    k.satin(k.tube('M12 7.6 V16.8 M7.4 12.2 H16.6', 2.9), { plate: 'A' }),
    k.bow(18.6, 4.7, 0.6, 24),
  ].flat(Infinity).filter(Boolean))
}
