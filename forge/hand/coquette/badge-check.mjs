// forge/hand/coquette/badge-check.mjs: the scalloped rosette of the badge family with a bold ribbon-red check
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.badge(k),
    k.satin(k.tube('M7.8 12.4 L10.8 15.4 L16.4 9.2', 2.8), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
