// forge/hand/coquette/postcard.mjs — a cream postcard with a perforated heart stamp, address lines, a short message and a red airmail edge
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const c = k.rr(1.6, 4.2, 22.4, 19.8, 2.2)
  return paint([
    k.cream(c),
    k.satin(k.inter(k.inset(c, 0.55), k.rect(0, 0, 24, 6.2)), { plate: 'K', ow: 0 , flat: true, flatRole: 'c3' }),
    k.ink('M12 8.4 V17.2', 0.8),
    k.fill(k.tube('M4.4 9.6 H9.4 M4.4 12.6 H9.4 M4.4 15.6 H7.6', 1.2), 'c2'),
    k.fill(k.tube('M14.4 17 H20', 1.2), 'c2'),
    k.body(k.laceRing(k.rr(15.2, 8, 19.6, 13, 0.3), 0.55, 0.25).f, { plate: 'A', ow: 0.4 }),
    k.heart(17.4, 10.5, 3.2, 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
