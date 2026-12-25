// forge/hand/coquette/package.mjs: the family box, corner on: rose lid, clean fold lines and a bow on top
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.box(k),
  ].flat(Infinity).filter(Boolean))
}
