// forge/hand/coquette/taco.mjs — a crisp gold taco shell bursting with blush lettuce, tomato and cream cheese
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const arc = (r, a0, a1, n) => k.circlePts(12, 19.4, r, a0, a1, n)
  return paint([
    k.body(k.union(k.path('M3 19 A9.4 11.6 0 0 1 21 19 Z'), ...k.circlePts(12, 18.6, 9.4, 180, 360, 9).slice(0, 10).map(([x, y]) => k.disc(x, y - 2, 2.1))), { plate: 'A' }),
    k.satin(k.union(k.disc(6.6, 10.2, 1.9), k.disc(12, 7.8, 1.9), k.disc(17.4, 10.2, 1.9)), { plate: 'A' }),
    k.cream(k.union(k.disc(9.2, 9.4, 1.5), k.disc(14.8, 9.4, 1.5)), { plate: 'A' }),
    k.gold(k.path('M3.4 21.6 C2.2 21.6 1.4 20.8 1.5 19.6 C1.9 13.6 6.2 9.6 12 9.6 C17.8 9.6 22.1 13.6 22.5 19.6 C22.6 20.8 21.8 21.6 20.6 21.6 Z'), { plate: 'K' }),
    k.fill(k.union(k.disc(7, 16, 0.55), k.disc(10.4, 13.6, 0.55), k.disc(14.6, 14.6, 0.55), k.disc(18.2, 17.4, 0.55), k.disc(11.6, 18, 0.55), k.disc(5.6, 19, 0.5), k.disc(15.6, 18.9, 0.5)), 'ink', { op: 0.55 }),
  ].flat(Infinity).filter(Boolean))
}
