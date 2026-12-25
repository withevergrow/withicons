// forge/hand/coquette/stroller.mjs — a vintage pram: ribbed rose hood, blush basket with lace, big gold wheels tucked under it; the old wheels floated loose
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M18.4 11.4 L20 7.4 H22', 1.8), { plate: 'K', ow: 0.45 }),
    k.rose(k.path('M2.8 11.6 C2.8 6 6.6 2.6 11.6 2.5 V11.6 Z')),
    k.ink('M11.2 11 L7.9 3.6 M11.2 11 L4.3 6.8', 0.7, { plate: 'A' }),
    k.body(k.path('M2.8 10.8 H19.4 C19.4 15.6 16 17.8 11.1 17.8 C6.2 17.8 2.8 15.6 2.8 10.8 Z')),
    k.lace('M3.9 12 H18.4', 0.66, { eyelets: false }),
    k.fill(k.pill(3.4, 11.3, 18.9, 12.2), 'c2'),
    k.heart(11.1, 14.9, 3.4, 0),
    k.gold(k.union(k.disc(6, 18.8, 3.2), k.disc(16.2, 18.8, 3.2)), { plate: 'K' }),
    k.cream(k.union(k.disc(6, 18.8, 1.9), k.disc(16.2, 18.8, 1.9)), { ow: 0.38 }),
    k.satin(k.union(k.disc(6, 18.8, 0.8), k.disc(16.2, 18.8, 0.8)), { plate: 'K', ow: 0.25 }),
  ].flat(Infinity).filter(Boolean))
}
