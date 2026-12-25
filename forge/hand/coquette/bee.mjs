// forge/hand/coquette/bee.mjs — a plump honey bee from above: gold body with wine stripes, a blush head and two cream wings
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const b = k.path('M12 8 C15.4 8 17 10.6 17 13.8 C17 17.6 14.6 20.4 12 22.4 C9.4 20.4 7 17.6 7 13.8 C7 10.6 8.6 8 12 8 Z')
  return paint([
    k.ink('M10.6 4.4 C10.4 2.8 9.4 2 7.8 2.1 M13.4 4.4 C13.6 2.8 14.6 2 16.2 2.1', 0.9),
    k.fill(k.union(k.disc(7.7, 2.2, 0.95), k.disc(16.3, 2.2, 0.95)), 'c3'),
    k.cream(k.ellipse(5.9, 11, 4.9, 3.1, 24)),
    k.cream(k.ellipse(18.1, 11, 4.9, 3.1, -24)),
    k.gold(b, { plate: 'K' }),
    k.ink(k.inter(k.union(k.tube('M5 12.4 Q12 13.8 19 12.4', 1.8), k.tube('M5 16.2 Q12 17.6 19 16.2', 1.8)), k.inset(b, 0.3)), 0),
    k.body(k.disc(12, 6.6, 3.1)),
    k.ink(k.union(k.disc(10.8, 6.2, 0.5), k.disc(13.2, 6.2, 0.5)), 0),
  ].flat(Infinity).filter(Boolean))
}
