// forge/hand/gothic/more-horizontal.mjs — three large, identical sapphire cabochons in gilt bezels on one line, so the
// overflow dots read at 16px; the old drawing's tiny gems with a recoloured middle looked weak and uneven.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const pts = [[4.6, 12], [12, 12], [19.4, 12]]
  const parts = [
    g.gilt(g.union(...pts.map(([x, y]) => g.circle(x, y, 3))), { thin: true, outline: 0.35, glint: false }),
    g.glass(g.union(...pts.map(([x, y]) => g.circle(x, y, 2.15))), 'c2', { outline: 0.22, glow: 0.35 }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
