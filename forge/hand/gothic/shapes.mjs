// forge/hand/gothic/shapes.mjs — a square, a circle and a triangle set close in a triangle, each the same stone frame
// glazed in its own glass (sapphire, ruby, gold), so the three read as one balanced set of toys.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const tri = g.grow(g.shrink(g.poly([[12, 11.9], [20.4, 22], [3.6, 22]]), 1.1), 1.1)
  const parts = [
    ...g.pane(g.rr(2.4, 2.2, 10.8, 10.6, 1.4), 'c2', { frame: 1.3, tracery: 'none' }),
    ...g.pane(g.circle(17.4, 6.4, 4.4), 'c1', { frame: 1.3, tracery: 'none', plate: 'A' }),
    ...g.pane(tri, 'c3', { frame: 1.3, tracery: 'none', plate: 'A' }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
