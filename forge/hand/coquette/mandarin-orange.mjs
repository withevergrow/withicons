// forge/hand/coquette/mandarin-orange.mjs — a squat round mandarin in warm gold satin with a rose leaf on a short
// stem, a navel dot and one soft segment curve; replaces a blush fruit whose bow hid the leaf and whose rind dots
// read as a face.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.gold(k.ellipse(12, 14, 9, 7.6), { plate: 'K', ow: 0.75 }),
    k.ink('M8.2 9.6 C6.6 12 6.6 16 8.6 19', 0.8),
    k.fill(k.disc(12, 7.4, 0.9), 'ink'),
    k.rose(k.tube('M12 7.4 C12 6 12.4 4.8 13.2 4', 1.2), { plate: 'A', ow: 0.35 }),
    k.rose(k.path('M12.8 5.4 C13.6 2.9 16.4 1.9 19.6 2.6 C18.6 5.1 15.8 6.4 12.8 5.4 Z'), { plate: 'A', ow: 0.5 }),
    k.sparkle(4.6, 5.2, 1.6),
  ]].flat(Infinity).filter(Boolean))
}
