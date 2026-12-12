// forge/hand/gothic/firecracker-string.mjs — three slim ruby glass crackers with gilt paper ends hanging by iron fuses
// from a sagging gilt cord, and one large gilt starburst under the middle one (the old bulky tubes read as bottles).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const C = [[4.6, 6.2, 15.4], [12, 7.4, 14.6], [19.4, 6.2, 15.4]]

export default function render() {
  const tubes = g.union(...C.map(([x, y0, y1]) => g.rr(x - 1.65, y0, x + 1.65, y1, 0.7)))
  const ends = g.union(...C.flatMap(([x, y0, y1]) => [g.rr(x - 1.95, y0, x + 1.95, y0 + 1.4, 0.5), g.rr(x - 1.95, y1 - 1.4, x + 1.95, y1, 0.5)]))
  const parts = [
    g.iron(g.union(g.seg(4.6, 3.4, 4.6, 6.4, 0.75), g.seg(12, 4.2, 12, 7.6, 0.75), g.seg(19.4, 3.4, 19.4, 6.4, 0.75))),
    g.glass(tubes, 'c1', { outline: 0.4, glint: false, glow: 0.3 }),
    g.gilt(g.union(ends, g.stroke('M1.6 2.4 Q12 6.2 22.4 2.4', 1.1)), { thin: true, outline: 0.32, glint: false }),
    g.gilt(g.star(12, 19.1, 3.5, 1.35, 8, -90), { plate: 'S', outline: 0.32 }),
    ...g.bead(12, 19.1, 0.9, 'c1', { plate: 'S' }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
