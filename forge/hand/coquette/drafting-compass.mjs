// forge/hand/coquette/drafting-compass.mjs — a drafting compass with chunky blush legs on a gold hinge knob and top handle, a gold needle point on the left, a cream pencil tip on the right, a gold arc brace and a gold twinkle beside it; replaces hairline legs that read as an A with a bow.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.wire('M8.4 13.4 Q12 15.6 15.6 13.4', 1, { plate: 'K' }),
    k.gold(k.poly([[5.6, 17.2], [7.2, 17.9], [4.9, 21.8]], 0.3), { plate: 'K', ow: 0.35 }),
    k.cream(k.poly([[19.4, 17], [16.8, 18.2], [19.3, 22]], 0.4), { ow: 0.45 }),
    k.fill(k.poly([[19.3, 20.4], [18.3, 20.9], [19.3, 22]], 0.2), 'ink'),
    k.body(k.union(k.poly([[10.6, 5.2], [13.3, 6.4], [7.8, 18.8], [5, 17.6]], 0.7), k.poly([[10.7, 6.4], [13.4, 5.2], [19.4, 17.4], [16.6, 18.6]], 0.7))),
    k.gold(k.pill(11, 1.2, 13, 4.6), { plate: 'K' }),
    k.gold(k.disc(12, 6, 2.4), { plate: 'K' }),
    k.fill(k.disc(12, 6, 0.65), 'ink'),
    k.sparkle(19.4, 4.2, 1.9),
  ]].flat(Infinity).filter(Boolean))
}
