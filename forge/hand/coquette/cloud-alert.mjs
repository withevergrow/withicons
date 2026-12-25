// forge/hand/coquette/cloud-alert.mjs — a full smooth cloud with a red exclamation mark; matches cloud-check
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { mark } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.disc(7.1, 14.7, 5), k.disc(12.4, 10.4, 6.4), k.disc(17.4, 15.1, 4.6), k.rect(7.1, 12, 17.4, 19.7))),
    { ...mark(k, 'alert', 12.2, 12.4, 4, 2.6), plate: 'A' },
  ].flat(Infinity).filter(Boolean))
}
