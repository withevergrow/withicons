// forge/hand/coquette/peacock-feather.mjs — an upright peacock feather: a gold stem, a scalloped blush vane with fine
// barbs below it, and a bold eye of gold, rose and ribbon red in the centre of the head; replaces the small blob.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const vane = k.ellipse(12, 9.4, 5.6, 7.2)
  const scal = k.union(k.circlePts(12, 9.4, 1, 0, 360, 16).map(([x, y]) => k.disc(12 + (x - 12) * 5.4, 9.4 + (y - 9.4) * 7, 1.15)))
  return paint([[
    k.ink('M12 16 L8.6 13.6 M12 17.6 L9 15.8 M12 19.2 L9.8 17.8 M12 16 L15.4 13.6 M12 17.6 L15 15.8 M12 19.2 L14.2 17.8', 0.6),
    k.body(k.union(vane, scal)),
    k.wire('M12 14 V22.2', 1.2, { plate: 'K' }),
    k.gold(k.ellipse(12, 9.8, 3.4, 4.3), { plate: 'A', ow: 0.45 }),
    k.rose(k.ellipse(12, 10.2, 2.2, 2.9), { plate: 'A', ow: 0.4 }),
    k.satin(k.ellipse(12, 10.6, 1.2, 1.6), { plate: 'A', ow: 0.35 }),
  ]].flat(Infinity).filter(Boolean))
}
