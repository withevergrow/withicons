// forge/hand/coquette/worried.mjs — the whole blush face with lifted brows, wavy mouth and one cream bead of sweat lying on top; the old drop bit a hole in the head and looked like blood
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.disc(12, 12.4, 9.2)),
    k.ink('M6.8 9.7 Q8 8.9 9.2 7.6 M17.2 9.7 Q16 8.9 14.8 7.6', 1, { plate: 'A' }),
    k.fill(k.union(k.ellipse(8.7, 12.2, 0.95, 1.2), k.ellipse(15.3, 12.2, 0.95, 1.2)), 'ink', { plate: 'A' }),
    k.ink('M8 17.3 Q9.4 15.4 10.7 16.7 Q12 18 13.3 16.7 Q14.6 15.4 16 17.3', 1),
    k.cream(k.path('M19.4 2.6 C20.8 4.8 22.2 6.3 22.2 8 A2.8 2.8 0 0 1 16.6 8 C16.6 6.3 18 4.8 19.4 2.6 Z'), { plate: 'S', ow: 0.5 }),
    k.bow(5.5, 5.5, 0.58, -20),
  ].flat(Infinity).filter(Boolean))
}
