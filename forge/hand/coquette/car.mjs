// forge/hand/coquette/car.mjs: a little blush car in profile: domed cabin, two cream windows, gold headlight, rose bumpers and pearl hubcaps
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.path('M4.6 11.4 L7 6.4 C7.6 5.2 8.6 4.6 10 4.6 H13.6 C15 4.6 16 5.1 16.8 6.2 L20 11.4 Z'), k.rr(0.9, 10.4, 23.1, 18, [2.8, 3.4, 1.8, 1.8]))),
    k.cream(k.poly([[6.6, 10.8], [8.4, 7], [9.2, 6.4], [11.2, 6.4], [11.2, 10.8]], 0.6), { ow: 0.5 }),
    k.cream(k.poly([[12.8, 6.4], [14.2, 6.4], [15.4, 7], [17.7, 10.8], [12.8, 10.8]], 0.6), { ow: 0.5 }),
    k.ink('M12 12.4 V17.4', 0.7), k.fill(k.pill(8.8, 12.6, 10.8, 13.6), 'c3'),
    k.gold(k.pill(20.6, 12, 23.1, 14.4), { plate: 'K', ow: 0.42 }),
    [6.2, 17.8].map(x => [k.rose(k.disc(x, 18, 3.2), { plate: 'A' }), k.pearl(x, 18, 1.4, { plate: 'A' })]),
    k.bow(3.6, 11, 0.5, -14),
  ].flat(Infinity).filter(Boolean))
}
