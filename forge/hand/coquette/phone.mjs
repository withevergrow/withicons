// forge/hand/coquette/phone.mjs — the whole blush handset with one small red heart on its grip, both ends clear
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.phone(k),
    k.heart(8.5, 14.8, 3.5, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
