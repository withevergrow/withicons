// forge/hand/coquette/cauldron.mjs — a round-bellied blush cauldron on three rose legs, a rose rim ellipse holding a
// red potion, and pearl and heart bubbles rising above it; replaces a lumpy pot whose bow got lost.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.union(k.rr(5.4, 16.4, 7.8, 21.8, 1.1), k.rr(10.8, 17.6, 13.2, 22.2, 1.1), k.rr(16.2, 16.4, 18.6, 21.8, 1.1)), { plate: 'K', ow: 0.45 }),
    k.body(k.ellipse(12, 13.9, 8.2, 6)),
    k.rose(k.ellipse(12, 9.4, 9, 2.3), { plate: 'K', ow: 0.55 }),
    k.satin(k.ellipse(12, 9.3, 6.6, 1.05), { plate: 'K', ow: 0 }),
    k.pearl(8.4, 5.4, 1.15, { plate: 'S' }),
    k.pearl(15.4, 3.2, 1.35, { plate: 'S' }),
    k.heart(12.2, 4.4, 3, -10, { plate: 'S' }),
  ]].flat(Infinity).filter(Boolean))
}
