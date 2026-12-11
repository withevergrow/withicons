// forge/hand/gothic/megaphone-off.mjs: megaphone muted: the megaphone's ruby glass horn and stone back cap drawn a size
// smaller and higher so its open mouth stays clear, crossed by the gilt slash (S) through the body below it.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const horn = g.path('M7.6 7.4 L16 3.2 Q18.6 2 18.6 4.6 V14.6 Q18.6 17.2 16 16 L7.6 11.8 Z')
  return paint([
    g.gilt(g.rr(5.6, 11, 8.6, 16.4, 1.3)),
    ...g.pane(horn, 'c1', { frame: 1.2, tracery: 'lancet', glass: { s: 2.6 } }),
    g.stone(g.rr(2.6, 7.2, 8.2, 12, [1.8, 0, 0, 1.8]), { ticks: [[[5.4, 7.2], [5.4, 12]]] }),
    g.gilt(g.rr(7.2, 6.4, 9, 12.8, 0.5), { thin: true }),
    ...g.slash(3.5, 3.5, 20.5, 20.5),
  ].flat(Infinity).filter(Boolean))
}
