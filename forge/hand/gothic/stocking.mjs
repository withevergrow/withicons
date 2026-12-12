// forge/hand/gothic/stocking.mjs — a Christmas stocking: a stone fur cuff over a ruby glass sock leaded in a diamond
// lattice, its foot kicked out to the right with gold glass heel and toe patches and a gilt hanging loop.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const BODY = 'M6.75 6.5 H14.5 V12.6 C14.5 13.4 15 13.9 15.8 14 L17.7 14.3 C19.7 14.6 21.1 16.1 21.1 18.1 C21.1 20.1 19.5 21.6 17.5 21.6 H12.6 C9.2 21.6 6.75 19.1 6.75 15.7 Z'

export default function render() {
  const body = g.path(BODY)
  const inner = g.shrink(body, 1.2)
  const heel = g.inter(inner, g.circle(6.6, 21.6, 5.1))
  const toe = g.inter(inner, g.path('M17.6 13 L24 13 L24 24 L16.4 24 C17.4 21 17.4 16 17.6 13 Z'))
  const parts = [
    g.gilt(g.stroke('M7.6 3.6 C7.4 1.4 10 1.4 9.8 3.6', 0.9), { thin: true, outline: 0.3, glint: false, plate: 'A' }),
    ...g.pane(body, 'c1', { frame: 1.2, tracery: 'quarry', glass: { s: 2.6, medallion: false } }),
    g.glass(heel, 'c3', { outline: 0.35, glint: false, glow: 0.3, plate: 'A' }),
    g.glass(toe, 'c3', { outline: 0.35, glint: false, glow: 0.3, plate: 'A' }),
    g.stone(g.rr(5.4, 3, 15.85, 7.9, 1.5), { plate: 'A', ticks: [[[8.9, 2.5], [8.9, 8.4]], [[12.4, 2.5], [12.4, 8.4]]] }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
