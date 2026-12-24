// forge/hand/coquette/phone-missed.mjs — the family handset and one clean ribbon-red arrow that comes in, bounces and leaves
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.phone(k),
    k.satin(k.tube('M21.9 4.6 L17.5 9.4 L12.8 3.6 M12.8 8.4 V3.4 H17.8', 1.9), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
