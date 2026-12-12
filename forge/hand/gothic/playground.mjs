// forge/hand/gothic/playground.mjs — a playground slide: a stone ladder tower under a pointed gold glass roof, a platform,
// and a long sapphire glass chute sweeping down to the right in a stone frame (the generated one read as a hook or an n).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const rails = g.union(g.seg(3.6, 9, 3.6, 21.4, 1.7), g.seg(9, 9, 9, 21.4, 1.7))
  const rungs = g.union(g.seg(3.6, 12.6, 9, 12.6, 1.2), g.seg(3.6, 16.2, 9, 16.2, 1.2), g.seg(3.6, 19.8, 9, 19.8, 1.2))
  return paint([
    g.stone(g.union(rails, rungs), { thin: true }),
    ...g.pane(g.stroke('M8.6 9.4 C12.6 9.4 13.4 13 15 16 C16.2 18.4 17.8 19.6 21.6 19.6', 3.6), 'c2', { frame: 1, tracery: 'none' }),
    g.stone(g.rr(2.4, 8.2, 10.6, 10, 0.6), { thin: true }),
    ...g.pane(g.poly([[2.2, 8], [10.4, 8], [6.3, 1.6]]), 'c3', { frame: 1, tracery: 'none' }),
  ].flat(Infinity).filter(Boolean))
}
