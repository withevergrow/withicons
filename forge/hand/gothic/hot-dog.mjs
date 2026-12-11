// forge/hand/gothic/hot-dog.mjs: a hot dog side on: a ruby glass sausage (A) poking out both ends of a pale stone bun,
// the bun's front lip wrapping its lower half, a gilt mustard zigzag along the top; replaces the green pickle-like roll.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const zig = [[5, 11.6], [6.75, 10.1], [8.5, 11.6], [10.25, 10.1], [12, 11.6], [13.75, 10.1], [15.5, 11.6], [17.25, 10.1], [19, 11.6]]
  return paint([
    g.stone(g.rr(3.6, 6.6, 20.4, 14, 3.6)),
    g.glass(g.rr(1.4, 8.6, 22.6, 13.6, 2.5), 'c1', { plate: 'A', glow: 0.34 }),
    g.gilt(g.stroke(zig, 0.85), { plate: 'A', thin: true, outline: 0.3, glint: false }),
    g.stone(g.path('M3 12.4 H21 C21 16.6 18.8 18.8 15.4 18.8 H8.6 C5.2 18.8 3 16.6 3 12.4 Z')),
  ].flat(Infinity).filter(Boolean))
}
