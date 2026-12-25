// forge/hand/coquette/cloud-upload.mjs — the family cloud, whole, with a bold ribbon-red arrow rising into it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.cloud(k, 1, 0, -3.2),
    k.satin(k.tube('M12 21.4 V10.6 M7.8 14.8 L12 10.6 L16.2 14.8', 2.7), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
