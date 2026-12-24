// forge/hand/coquette/pandal.mjs — a festive tent: peaked striped canopy with a lace valance, gold poles, tied-back drapes and a hanging lamp
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const ROOF = k.path('M12 3.4 C13.6 6.4 17.6 8 22 9 V11 H2 V9 C6.4 8 10.4 6.4 12 3.4 Z')
const DRAPE = k.path('M4 11 H11 C10.6 14 8.6 15.8 6.4 16.6 C7 18 7.2 19.4 7.2 21 H4 Z')

export default function render() {
  return paint([
    k.body(k.union(DRAPE, k.mirrorX(DRAPE, 12)), { plate: 'A' }),
    k.satin(k.union(k.seg(4, 16.4, 6.7, 16.4, 1.5), k.seg(17.3, 16.4, 20, 16.4, 1.5)), { plate: 'A', ow: 0.4 }),
    k.gold(k.union(k.rect(2.4, 10, 4.6, 21), k.rect(19.4, 10, 21.6, 21)), { plate: 'K' }),
    k.gold(k.tube('M12 11 V14', 0.9), { plate: 'A', ow: 0.3 }),
    k.satin(k.poly([[12, 13.4], [14, 15.9], [12, 18.6], [10, 15.9]], 0.4), { plate: 'A' }),
    k.lace('M3 11 H21', 0.95, { plate: 'K' }),
    k.rose(ROOF, { plate: 'K' }),
    k.cream(k.inter(ROOF, k.union(k.path('M12 2 L9.6 12 H14.4 Z'), k.path('M12 3 L4 12 H7 Z'), k.path('M12 3 L20 12 H17 Z'))), { ow: 0.35 }),
    k.gold(k.disc(12, 2.8, 1.35), { plate: 'K' }),
    k.rose(k.pill(1.4, 20, 22.6, 22.4), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
