// forge/hand/coquette/mosque.mjs — an onion dome over blush walls with two slim minarets, arched windows and a gold crescent; the old minaret stood apart like a bottle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const cap = x => k.path(`M${x} 4 C${x + 0.5} 5.6 ${x + 1.7} 6.4 ${x + 1.7} 8.8 H${x - 1.7} C${x - 1.7} 6.4 ${x - 0.5} 5.6 ${x} 4 Z`)

export default function render() {
  return paint([
    k.gold(k.tube('M12 4 V7', 0.95), { plate: 'S', ow: 0.3 }),
    k.gold(k.cut(k.disc(12, 2.7, 1.9), k.disc(12.9, 2.1, 1.45)), { plate: 'S', ow: 0.36 }),
    k.rose(k.union(cap(3.4), cap(20.6)), { plate: 'K', ow: 0.5 }),
    k.body(k.union(k.rr(2, 8.6, 4.8, 21, 0.3), k.rr(19.2, 8.6, 22, 21, 0.3)), { ow: 0.5 }),
    k.gold(k.union(k.pill(1.2, 8, 5.6, 9.8), k.pill(18.4, 8, 22.8, 9.8)), { plate: 'K', ow: 0.4 }),
    k.rose(k.path('M12 4.9 C13 7 18 7.8 18 11.4 C18 12.8 17.5 13.8 16.8 14.4 H7.2 C6.5 13.8 6 12.8 6 11.4 C6 7.8 11 7 12 4.9 Z'), { plate: 'K' }),
    k.body(k.rr(4.6, 13.2, 19.4, 21, 0.5)),
    k.satin(k.arch(9.9, 14.9, 14.1, 20.9), { plate: 'K' }),
    k.cream(k.union(k.arch(6.2, 15.6, 8.2, 18.8), k.arch(15.8, 15.6, 17.8, 18.8)), { ow: 0.35 }),
  ].flat(Infinity).filter(Boolean))
}
