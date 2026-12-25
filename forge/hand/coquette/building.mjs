// forge/hand/coquette/building.mjs: a pretty blush apartment house: rose cornice, lit cream windows in even rows, a ribbon-red arched door and a side wing
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.rr(13.4, 9, 21.4, 21.4, [0, 1.8, 0, 0]), { plate: 'K' }),
    k.cream(k.union(k.rr(17.1, 11.8, 19.3, 14, 0.4), k.rr(17.1, 15.8, 19.3, 18, 0.4)), { ow: 0.45 }),
    k.body(k.rr(3.4, 3.4, 15.2, 21.4, [1, 1, 0, 0])),
    k.rose(k.rr(2.2, 1.8, 16.4, 5, 1.2), { plate: 'K' }),
    k.cream(k.union([7, 11.4].flatMap(y => [5.4, 10.4].map(x => k.rr(x, y, x + 2.8, y + 2.8, 0.5)))), { ow: 0.45 }),
    k.satin(k.rr(7.2, 16, 11.4, 21.6, [2.1, 2.1, 0, 0]), { plate: 'A', ow: 0.5 }),
    k.rose(k.pill(1, 20, 23, 22.8), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
