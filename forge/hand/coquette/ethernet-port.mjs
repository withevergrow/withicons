// forge/hand/coquette/ethernet-port.mjs — a wall socket with the stepped RJ45 opening and gold contacts; the old one read as a ghost face
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(2.4, 2.8, 21.6, 21.2, 2.8)),
    k.rose(k.path('M5.6 6.4 H18.4 V14.2 H15.8 V16.4 H13.9 V18.4 H10.1 V16.4 H8.2 V14.2 H5.6 Z'), { plate: 'K' }),
    k.gold(k.union([7.5, 9.75, 12, 14.25, 16.5].map(x => k.rr(x - 0.65, 6.4, x + 0.65, 10.8, 0.4))), { ow: 0.3 }),
    k.pearl(5, 18.6, 0.9, { plate: 'K' }), k.pearl(19, 18.6, 0.9, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
