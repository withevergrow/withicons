// forge/hand/gothic/cable-car.mjs: an aerial cable car: an iron cable sloping across the top, a gilt trolley and hanger
// arm, and a stone cabin with a wide row of sapphire windows over a ruby skirt band; replaces the mushy generated gondola.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const cabin = g.path('M7.4 8.6 H16.6 C18.2 8.6 19.4 9.8 19.4 11.4 V18.4 C19.4 19.6 18.4 20.6 17.2 20.6 H6.8 C5.6 20.6 4.6 19.6 4.6 18.4 V11.4 C4.6 9.8 5.8 8.6 7.4 8.6 Z')
  return paint([
    g.stone(g.seg(1.6, 5.6, 22.4, 1.9, 1.1), { thin: true, outline: 0.35 }),
    g.gilt(g.union(g.seg(12, 4.4, 12, 8.4, 1.3), g.rr(9.6, 7.4, 14.4, 9.2, 0.6)), { thin: true }),
    g.gilt(g.rr(9.8, 2.6, 14.2, 5, 1.2), { thin: true, glint: false }),
    g.stone(cabin),
    g.glass(g.rr(6.6, 10.8, 17.4, 15.2, 0.8), 'c2', { outline: 0.4, glow: 0.3, tracery: [[[10.2, 10.4], [10.2, 15.6]], [[13.8, 10.4], [13.8, 15.6]]] }),
    g.glass(g.rr(6.6, 17, 17.4, 18.8, 0.6), 'c1', { outline: 0.35, glint: false }),
  ].flat(Infinity).filter(Boolean))
}
