// forge/hand/coquette/cloud-download.mjs — the family cloud, whole, with a bold ribbon-red arrow coming down out of it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.cloud(k, 1, 0, -3.2),
    k.satin(k.tube('M12 10.4 V21 M7.8 16.8 L12 21 L16.2 16.8', 2.7), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
