// forge/hand/coquette/axe.mjs — a broad axe on a gold haft with a cream honed edge and a bow below the head; the old bow covered the blade
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const R = pts => rotP(pts, 36).map(([x, y]) => [13.4 + (x - 12) * 0.87, 13.7 + (y - 12) * 0.87]), D = d => k.poly(R(parsePath(d)[0].pts), 0.35)
const head = D('M16.2 2.6 L10.2 2.8 C8 2.8 5.8 1.8 4.2 -0.4 C1.6 3.6 1.6 8.6 4.2 12.6 C5.8 10.2 8 9 10.2 9 L16.2 9.2 Z')

export default function render() {
  return paint([
    k.gold(k.tube(R([[13, 0.6], [13, 22.4]]), 2.7), { plate: 'K' }),
    k.body(head),
    k.cream(k.inter(head, D('M4.2 -2 L6 -1 C4 3.4 4 8.8 6 13.2 L4.2 14 L0 14 V-2 Z')), { ow: 0.5 }),
    k.bow(...R([[13, 13]])[0], 0.66, 36),
  ].flat(Infinity).filter(Boolean))
}
