// forge/hand/gothic/avatar-dino.mjs — a long-necked dino head in profile as emerald glass in a stone frame: a rounded
// snout, a grisaille eye with a candle catch-light, a leaded smile and nostril, a pale stone belly down the throat
// and gilt back spikes, so the silhouette reads as a dinosaur (the generated one was a lumpy blue outline).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const BODY = 'M5.6 21.6 C5.4 17 6 13 7.4 9.8 C8.6 6.6 9.8 3.4 13.4 2.8 C15.8 2.4 18.2 3 19.8 4 C21 4.8 21.6 5.8 21.6 7.2 C21.6 8.8 20.6 9.8 18.8 10 L15.4 10.3 C14 10.5 13.2 11.4 13.2 13 C13.2 15.8 14 18.8 15.2 21.6 Z'

export default function render() {
  const B = g.path(BODY)
  const spikes = g.union(
    g.poly([[8.6, 6.6], [6.2, 5.4], [7.6, 8.6]]),
    g.poly([[7.2, 10.2], [4.6, 9.6], [6.6, 12.6]]),
    g.poly([[6.3, 14], [3.6, 14], [6, 16.6]]),
  )
  const belly = g.inter(g.shrink(B, 1.1), g.path('M12.4 10.6 L16 10.4 L16.4 22 L12.6 22 Z'))
  return paint([
    g.gilt(spikes, { thin: true, glint: false, plate: 'deco' }),
    ...g.pane(B, 'c4', { frame: 1.1, tracery: 'none', glass: { glow: 0.28, dark: 0.3 } }),
    g.stone(belly, { thin: true, outline: 0.32, ticks: [[[12, 14], [17, 14]], [[12, 17.4], [17, 17.4]]] }),
    g.recess(g.ellipse(15.4, 5.8, 1, 1.2), { outline: 0.1 }),
    g.shine(g.dot(15.7, 5.3, 0.32), { op: 0.95 }),
    g.lead([[[20.6, 8.4], [18.6, 8.7], [17.2, 8.2]], [[19.9, 5.3], [20.2, 5.6]]], { w: 0.6 }),
  ].flat(Infinity).filter(Boolean))
}
