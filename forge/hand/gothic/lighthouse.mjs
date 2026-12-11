// forge/hand/gothic/lighthouse.mjs: a lighthouse: a wide tapered stone tower banded in ruby glass on a stone ledge, a
// gallery, a glowing gold lamp room (A) under a gilt cap, and one clean gold beam either side (S).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const tower = g.poly([[9.4, 10.6], [14.6, 10.6], [16.8, 20.4], [7.2, 20.4]])
  const bands = g.inter(tower, g.union(g.rect(0, 12.6, 24, 14.6), g.rect(0, 16.6, 24, 18.6)))
  return paint([
    g.glass(g.union(g.poly([[9, 7], [2.4, 4.4], [2.4, 9.6], [9, 8.2]]), g.poly([[15, 7], [21.6, 4.4], [21.6, 9.6], [15, 8.2]])), 'c3', { plate: 'S', outline: 0.3, glint: false, glow: 0.45 }),
    g.stone(tower),
    g.glass(bands, 'c1', { outline: 0.3, glint: false }),
    g.stone(g.rr(3.4, 20, 20.6, 22, 0.9), { thin: true }),
    g.stone(g.rr(8, 9.6, 16, 11.2, 0.6), { thin: true }),
    g.glass(g.rr(9.8, 5.6, 14.2, 9.6, 0.4), 'c3', { plate: 'A', outline: 0.35, glow: 0.5, tracery: [[[12, 5.4], [12, 9.8]]] }),
    g.gilt(g.union(g.path('M8.8 6 Q9.6 3.4 12 2.8 Q14.4 3.4 15.2 6 Z'), g.circle(12, 2.3, 0.75)), { thin: true }),
  ].flat(Infinity).filter(Boolean))
}
