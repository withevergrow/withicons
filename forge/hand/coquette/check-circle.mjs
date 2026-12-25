// forge/hand/coquette/check-circle.mjs: a blush satin button with a ribbon-red check and a bow on its rim, one family with plus, minus and x
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.disc(12, 12.2, 9.6)),
    k.satin(k.tube('M7.4 12.6 L10.8 16 L16.8 9.4', 2.9), { plate: 'A' }),
    k.bow(18.6, 4.7, 0.6, 24),
  ].flat(Infinity).filter(Boolean))
}
