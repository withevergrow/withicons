// forge/hand/gothic/skateboard.mjs: a skateboard side on: a ruby glass deck in a stone edge with both tails kicked up,
// iron trucks hanging under it and two gilt wheels (A) tucked beneath; replaces the bare bar with two balls.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const deck = 'M2 8.6 C2.4 11 3.8 12.2 6.2 12.2 H17.8 C20.2 12.2 21.6 11 22 8.6'
  return paint([
    g.iron(g.union(g.poly([[5.4, 12.6], [8.6, 12.6], [7.6, 15.2], [6.4, 15.2]]), g.poly([[15.4, 12.6], [18.6, 12.6], [17.6, 15.2], [16.4, 15.2]])), { outline: 0.3 }),
    g.stone(g.stroke(deck, 2.4)),
    g.glass(g.stroke(deck, 1), 'c1', { outline: 0.2, glint: false, glow: 0.3 }),
    g.gilt(g.union(g.circle(7, 17, 2.3), g.circle(17, 17, 2.3)), { plate: 'A' }),
    g.iron(g.union(g.circle(7, 17, 0.7), g.circle(17, 17, 0.7)), { plate: 'A', outline: 0 }),
  ].flat(Infinity).filter(Boolean))
}
