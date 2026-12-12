// forge/hand/gothic/minus.mjs — the plus cross's horizontal arm alone: a full-width ruby glass bar with trefoil
// terminals in the same stone frame and a gilt quatrefoil boss, so minus matches plus in length, weight and bevel.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  return paint([
    ...g.pane(g.union(g.seg(5, 12, 19, 12, 4.6), g.foil(3.4, 12, 2.6, 3, 180), g.foil(20.6, 12, 2.6, 3, 0)), 'c1', { frame: 1.2, tracery: 'none' }),
    g.gilt(g.foil(12, 12, 3.4, 4, -45)),
    g.glass(g.circle(12, 12, 1.2), 'c3', { outline: 0.3, glint: false }),
  ].flat(Infinity).filter(Boolean))
}
