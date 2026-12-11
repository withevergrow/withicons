// forge/hand/coquette/dragon-head.mjs — a calm front-facing dragon head: two branched gold horns, spiky blush frills,
// two wine eyes under fierce brows, a rose snout with two nostrils, a mouth with little fangs and two curling rose
// whiskers; replaces the busy horn-whisker-teeth-bow tangle that was muddy at 24px.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const frill = k.path('M5 8.6 L1.6 8.8 L3.4 11 L1.2 12.6 L4 13.6 L2.8 16 L6.4 15 Z M19 8.6 L22.4 8.8 L20.6 11 L22.8 12.6 L20 13.6 L21.2 16 L17.6 15 Z')
  return paint([[
    k.gold(k.union(k.tube('M8.8 6.4 C8 4.4 6.8 3 5 2.2 M7.4 4.2 L5.4 5', 1.6), k.tube('M15.2 6.4 C16 4.4 17.2 3 19 2.2 M16.6 4.2 L18.6 5', 1.6)), { plate: 'A' }),
    k.body(k.union(frill, k.ellipse(12, 10.6, 7, 5.2))),
    k.rose(k.union(k.tube('M7.6 15.6 C4.8 15.4 3 16.8 3.4 18.8 C3.7 20.2 5.4 20.2 5.4 19', 1.2), k.tube('M16.4 15.6 C19.2 15.4 21 16.8 20.6 18.8 C20.3 20.2 18.6 20.2 18.6 19', 1.2)), { plate: 'A' }),
    k.rose(k.rr(7.4, 12.8, 16.6, 20.8, 3.6), { plate: 'K' }),
    k.ink('M7.2 8.4 L10.2 9.2 M16.8 8.4 L13.8 9.2', 0.9),
    k.ink(k.union(k.ellipse(9, 10.6, 0.95, 1.2), k.ellipse(15, 10.6, 0.95, 1.2)), 0),
    k.fill(k.union(k.disc(9.3, 10.2, 0.32), k.disc(15.3, 10.2, 0.32)), 'shine'),
    k.ink(k.union(k.ellipse(10.4, 15, 0.6, 0.8), k.ellipse(13.6, 15, 0.6, 0.8)), 0),
    k.ink('M9.2 17.8 Q12 19.2 14.8 17.8', 0.9),
    k.fill(k.path('M10 18.3 L10.7 18.5 L10.35 19.6 Z M14 18.3 L13.3 18.5 L13.65 19.6 Z'), 'edge'),
  ]].flat(Infinity).filter(Boolean))
}
