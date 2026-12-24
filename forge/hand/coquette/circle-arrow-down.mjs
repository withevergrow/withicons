// forge/hand/coquette/circle-arrow-down.mjs — the family lace button with a ribbon-red arrow (same scallops as its siblings)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.button(k),
    k.satin(k.tube('M12 7.2 V16.4 M7.9 12.6 L12 16.7 L16.1 12.6', 2.5), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
