// forge/hand/coquette/castle.mjs — a fairy-tale castle: a tall keep between two round towers, rose cone roofs, battlements, a pennant and a red gate
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.satin(k.poly([[12, 0.9], [16.2, 2.3], [12, 3.8]], 0.3), { plate: 'K', ow: 0.45 }),
    k.gold(k.seg(12, 1.4, 12, 5, 0.95), { plate: 'K' }),
    k.body(k.rect(9, 8, 15, 16)),
    k.rose(k.poly([[12, 3.4], [16.2, 9.2], [7.8, 9.2]], 0.5), { plate: 'K' }),
    k.ink(k.arch(11.3, 10.4, 12.7, 12.8), 0),
    k.body(k.union(k.rect(5, 15, 19, 21.8), k.rr(7, 13.4, 9.1, 17, 0.4), k.rr(10.95, 13.4, 13.05, 17, 0.4), k.rr(14.9, 13.4, 17, 17, 0.4))),
    k.body(k.rr(2.4, 11, 7.6, 21.8, 0.7)), k.body(k.rr(16.4, 11, 21.6, 21.8, 0.7)),
    k.rose(k.poly([[5, 5.4], [8.8, 12.2], [1.2, 12.2]], 0.5), { plate: 'K' }), k.rose(k.poly([[19, 5.4], [22.8, 12.2], [15.2, 12.2]], 0.5), { plate: 'K' }),
    k.ink(k.union(k.arch(4.3, 14.2, 5.7, 16.8), k.arch(18.3, 14.2, 19.7, 16.8)), 0),
    k.satin(k.arch(9.6, 15.8, 14.4, 21.8), { plate: 'K' }),
    k.pearl(13, 19, 0.5, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
