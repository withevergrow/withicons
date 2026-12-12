// forge/hand/coquette/kanban.mjs — a blush board with a rose header and three lanes holding three, two and one cream
// cards, a small bow on the corner; replaces the empty rounded box with three slots.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const COLS = [[3.7, 8.3, 3], [9.7, 14.3, 2], [15.7, 20.3, 1]]
export default function render() {
  const cards = []
  for (const [x0, x1, n] of COLS) for (let i = 0; i < n; i++) cards.push(k.rr(x0, 8.1 + i * 4.3, x1, 11.3 + i * 4.3, 0.9))
  return paint([[
    k.body(k.rr(2, 3, 22, 21.5, 2.4)),
    k.rose(k.inter(k.rr(2, 3, 22, 21.5, 2.4), k.rect(0, 0, 24, 6.6)), { plate: 'K' }),
    k.cream(k.union(cards), { plate: 'A', ow: 0.5 }),
    k.bow(20.2, 3.6, 0.48, 18),
  ]].flat(Infinity).filter(Boolean))
}
