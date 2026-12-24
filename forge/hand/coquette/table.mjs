// forge/hand/coquette/table.mjs: a cream sheet with a rose header row and fine even cell rules that stop inside the frame
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const win = k.rr(2.2, 3, 21.8, 21, 2.6)
  return paint([
    k.cream(win, { detail: k.inter(win, k.tube('M2 14.9 H22 M8.8 8 V21 M15.3 8 V21', 0.75)) }),
    k.rose(k.inter(win, k.rect(0, 0, 24, 9)), { plate: 'K' }),
    k.heart(5.6, 6.1, 2.9, 0, { plate: 'K', ow: 0.4 }),
  ].flat(Infinity).filter(Boolean))
}
