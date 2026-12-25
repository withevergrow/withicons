// forge/hand/coquette/screwdriver.mjs — a chunky fluted handle in blush and rose, a gold collar and shaft, a flared flat blade
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const R = p => rotP(p, 45, 12, 12), S = (pts, r) => k.poly(R(pts), r)

export default function render() {
  return paint([
    k.gold(S([[10.9, -0.6], [13.1, -0.6], [13.1, 12], [10.9, 12]], 0), { plate: 'K' }),
    k.gold(S([[10, -2.4], [14, -2.4], [13.4, 1.4], [10.6, 1.4]], 0.4), { plate: 'K' }),
    k.body(S(parsePath('M10 11 H14 C14.4 12.6 15.8 13 15.8 15 V21.6 C15.8 24 14.4 25.2 12 25.2 C9.6 25.2 8.2 24 8.2 21.6 V15 C8.2 13 9.6 12.6 10 11 Z')[0].pts, 0)),
    k.rose(k.union(k.seg(...R([[10.4, 16.2], [10.4, 20.6]]).flat(), 1.3), k.seg(...R([[13.6, 16.2], [13.6, 20.6]]).flat(), 1.3)), { plate: 'K', ow: 0.35 }),
    k.satin(S([[9.4, 10], [14.6, 10], [14.6, 12.4], [9.4, 12.4]], 0.7), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
