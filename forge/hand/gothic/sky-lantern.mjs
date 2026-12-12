// forge/hand/gothic/sky-lantern.mjs — a round ruby glass lantern with leaded ribs and a gold flame glowing inside,
// gilt cap and base on a hanging hook, and three gilt tassels beneath (the old hexagon read as a robot).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const FLAME = 'M12 8.6 C13.7 10.4 14.4 11.9 14.4 13.1 A2.4 2.4 0 0 1 9.6 13.1 C9.6 11.9 10.3 10.4 12 8.6 Z'

export default function render() {
  const body = g.ellipse(12, 11.6, 6.9, 6.3)
  const ribs = [-0.62, 0.62].map(k => Array.from({ length: 9 }, (_, i) => {
    const t = -1 + i / 4, y = 11.6 + t * 6.3
    return [12 + k * 6.9 * Math.sqrt(Math.max(0, 1 - t * t)), y]
  }))
  const tassels = g.union(g.seg(10.2, 18.8, 9.7, 21, 0.85), g.seg(12, 18.8, 12, 21.6, 0.85), g.seg(13.8, 18.8, 14.3, 21, 0.85),
    g.circle(9.6, 21.2, 0.85), g.circle(14.4, 21.2, 0.85), g.circle(12, 21.9, 0.85))
  const parts = [
    g.gilt(tassels, { plate: 'A', thin: true, outline: 0.3, glint: false }),
    ...g.pane(body, 'c1', { frame: 1.2, tracery: ribs, glass: { dark: 0.4 } }),
    g.cut(g.grow(g.path(FLAME), 0.4)),
    g.glass(g.path(FLAME), 'c3', { outline: 0.3, glow: 0.6, glint: false }),
    g.gilt(g.union(g.rr(8.8, 4, 15.2, 6.2, 0.9), g.seg(12, 1.6, 12, 4.4, 0.9)), { outline: 0.35 }),
    g.gilt(g.rr(9.3, 17, 14.7, 19, 0.9), { outline: 0.35 }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
