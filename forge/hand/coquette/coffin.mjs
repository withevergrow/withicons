// forge/hand/coquette/coffin.mjs — a rose casket tilted to show its side, a blush lid panel and a gold cross
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const R = p => rotP(p, 12, 12, 12), C = [[8.6, 2.6], [15.4, 2.6], [19, 8.6], [15.2, 21.4], [8.8, 21.4], [5, 8.6]]
const IN = [[9.5, 4.4], [14.5, 4.4], [17, 8.8], [13.9, 19.6], [10.1, 19.6], [7, 8.8]]
const box = k.poly(R(C), 0.9)

export default function render() {
  return paint([
    k.satin(k.union([0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4].map(d => k.move(box, d, d - 0.2))), { plate: 'K' }),
    k.rose(box, { plate: 'K' }),
    k.body(k.poly(R(IN), 0.6), { ow: 0.45 }),
    k.gold(k.union(k.seg(...R([[12, 7]])[0], ...R([[12, 15.4]])[0], 1.8), k.seg(...R([[9.7, 9.6]])[0], ...R([[14.3, 9.6]])[0], 1.8)), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
