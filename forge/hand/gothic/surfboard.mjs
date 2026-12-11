// forge/hand/gothic/surfboard.mjs: a surfboard on the diagonal: a bold emerald glass board in a stone rim, pointed
// nose top right, round tail bottom left, a gilt stringer (A) down its spine and an iron fin off the tail.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const board = g.path('M21 3 C17.2 4.4 12.4 7.2 9 10.6 C5.4 14.2 3.2 17.6 4.2 19.8 C6.4 20.8 9.8 18.6 13.4 15 C16.8 11.6 19.6 6.8 21 3 Z')
  return paint([
    g.gilt(g.path('M8.4 17.2 L11.6 21.4 C10.6 21.8 9.6 21.6 8.8 21 L6.6 18.6 Z'), { thin: true }),
    ...g.pane(board, 'c4', { frame: 1.1, tracery: 'none', glass: { glow: 0.3 } }),
    g.gilt(g.seg(6.4, 17.6, 18.4, 5.6, 0.9), { plate: 'A', thin: true, outline: 0.3, glint: false }),
  ].flat(Infinity).filter(Boolean))
}
