// forge/hand/coquette/spy.mjs — a pinched fedora with a red band over round gold spectacles; the old hat had no brim
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const crown = k.path('M6.2 10.6 L7.4 4.8 C7.8 2.6 9.8 2.2 12 3.6 C14.2 2.2 16.2 2.6 16.6 4.8 L17.8 10.6 Z')

export default function render() {
  return paint([
    k.body(crown),
    k.satin(k.inter(crown, k.rect(4, 7.4, 20, 11)), { plate: 'K', ow: 0.5 }),
    k.body(k.tube('M2.8 10 Q12 12.8 21.2 10', 2.7)),
    k.gold(k.union(k.disc(7, 17.4, 4), k.disc(17, 17.4, 4), k.tube('M10 16.8 Q12 15.2 14 16.8', 1.6))),
    k.rose(k.union(k.disc(7, 17.4, 2.7), k.disc(17, 17.4, 2.7)), { ow: 0.42 }),
  ].flat(Infinity).filter(Boolean))
}
