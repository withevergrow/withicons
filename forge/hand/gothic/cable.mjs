// forge/hand/gothic/cable.mjs — a cord: one smooth carved stone S-curve joining two chunky plug heads, each a stone-framed
// glass body (sapphire, ruby) with gilt prongs (the pulsing part), so it reads as a cable, not a pipe.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  return paint([
    g.stone(g.stroke('M5.6 10.6 C5.6 19.4 18.4 4.6 18.4 13.4', 2.4), { thin: true }),
    g.gilt(g.union(g.rr(3.3, 1.6, 4.7, 5.2, 0.5), g.rr(6.5, 1.6, 7.9, 5.2, 0.5)), { plate: 'A', thin: true, glint: false }),
    g.gilt(g.union(g.rr(16.1, 18.8, 17.5, 22.4, 0.5), g.rr(19.3, 18.8, 20.7, 22.4, 0.5)), { plate: 'A', thin: true, glint: false }),
    ...g.pane(g.rr(2.2, 4.4, 9, 11.4, [1, 1, 2.4, 2.4]), 'c2', { frame: 1.2, tracery: 'none' }),
    ...g.pane(g.rr(15, 12.6, 21.8, 19.6, [2.4, 2.4, 1, 1]), 'c1', { frame: 1.2, tracery: 'none' }),
  ].flat(Infinity).filter(Boolean))
}
