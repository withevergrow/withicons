// forge/hand/coquette/volcano.mjs — a blush truncated volcano cone with a ribbon-red lava crater and lava drips down the slope, a cream smoke puff rising and a gold spark; replaces a plain triangle that read as a mountain.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const cone = k.poly([[2.6, 21.2], [8.6, 9.4], [15.4, 9.4], [21.4, 21.2]], 0.9)
  const lava = k.path('M8 9 H16 L17.2 11.6 C16.2 11.8 15.6 12.4 15.6 13.6 C15.6 15 13.6 15 13.6 13.6 C13.6 12.6 13.2 12 12.2 12.1 C11.2 12.2 11 13 11 15.6 C11 17.4 8.8 17.4 8.8 15.6 V13 C8.8 12.2 8.2 11.8 6.8 11.7 Z')
  return paint([[
    k.body(cone),
    k.satin(k.inter(lava, k.inset(cone, 0.3)), { plate: 'K', ow: 0.4 }),
    k.fill(k.ellipse(12, 9.9, 2.6, 0.55), 'ink'),
    k.cream(k.union(k.disc(9.4, 5.4, 1.9), k.disc(12.4, 3.6, 2.5), k.disc(15.4, 5, 1.9), k.rr(9.2, 4.8, 15.8, 7.2, 1.2)), { plate: 'A', ow: 0.45 }),
    k.sparkle(19.2, 3.8, 1.7),
  ]].flat(Infinity).filter(Boolean))
}
