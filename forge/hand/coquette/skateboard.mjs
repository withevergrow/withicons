// forge/hand/coquette/skateboard.mjs — a tilted skateboard in side view: curved blush deck with a red grip line, gold trucks and big rose wheels
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, -12, 12, 12), deck = k.along('M2.8 7.6 C4.2 7.8 4.6 10.6 6.4 10.6 H17.6 C19.4 10.6 19.8 7.8 21.2 7.6', 0.5)
  return paint([
    k.gold(k.union(k.poly(R([[4.8, 11], [9.2, 11], [8, 15.4], [6, 15.4]]), 0.4), k.poly(R([[14.8, 11], [19.2, 11], [18, 15.4], [16, 15.4]]), 0.4)), { plate: 'A' }),
    k.body(k.tube(R(deck), 3)),
    k.fill(k.tube(R(deck.slice(4, -4).map(([x, y]) => [x, y + 0.55])), 0.75), 'c3'),
    k.rose(k.union(...R([[7, 16.2], [17, 16.2]]).map(([x, y]) => k.disc(x, y, 3.3)))),
    k.cream(k.union(...R([[7, 16.2], [17, 16.2]]).map(([x, y]) => k.disc(x, y, 1.4))), { plate: 'A', ow: 0.4 }),
  ].flat(Infinity).filter(Boolean))
}
