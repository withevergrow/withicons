// forge/hand/coquette/pill-bottle.mjs — a medicine bottle with a ridged rose cap, cream label with a red cross and a capsule in front; the old one was three stacked boxes
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const T = 'M14.6 20.4 L20 17.2'

export default function render() {
  return paint([
    k.body(k.rr(4.4, 7.4, 17.6, 21.6, 2.4)),
    k.cream(k.rect(4.8, 10.6, 17.2, 17.8), { ow: 0.45 }),
    k.satin(k.union(k.pill(8, 13.2, 14, 15.2), k.pill(10, 11.2, 12, 17.2)), { plate: 'K', ow: 0.4 }),
    k.rose(k.rr(3.4, 2.4, 18.6, 8, 1.6), { plate: 'K' }),
    k.ink('M6.6 4 V6.4 M9.3 4 V6.4 M12.7 4 V6.4 M15.4 4 V6.4', 0.7),
    k.cream(k.tube(T, 4.6)),
    k.satin(k.inter(k.tube(T, 4.6), k.side(17.3, 18.8, 59.3)), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
