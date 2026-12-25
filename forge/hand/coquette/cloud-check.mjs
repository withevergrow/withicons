// forge/hand/coquette/cloud-check.mjs — a full smooth cloud with a red check; the old one was small and nicked at the base
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { mark } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.disc(7.1, 14.7, 5), k.disc(12.4, 10.4, 6.4), k.disc(17.4, 15.1, 4.6), k.rect(7.1, 12, 17.4, 19.7))),
    mark(k, 'check', 12.1, 13.6, 3.5, 2.5),
  ].flat(Infinity).filter(Boolean))
}
