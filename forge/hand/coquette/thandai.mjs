// forge/hand/coquette/thandai.mjs — a tall rose clay kulhad with a cream band of red dots, a cream milk surface and a
// garnish of gold almond slivers and a red rose petal; replaces the bucket-like cup with no drink cues.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.path('M4.8 6.8 H19.2 C19.2 12.4 18.2 17.6 16.8 20.2 Q16.2 21.6 14.6 21.6 H9.4 Q7.8 21.6 7.2 20.2 C5.8 17.6 4.8 12.4 4.8 6.8 Z'), { plate: 'K' }),
    k.cream(k.inter(k.path('M4.8 6.8 H19.2 C19.2 12.4 18.2 17.6 16.8 20.2 Q16.2 21.6 14.6 21.6 H9.4 Q7.8 21.6 7.2 20.2 C5.8 17.6 4.8 12.4 4.8 6.8 Z'), k.rect(0, 12.6, 24, 15.2)), { ow: 0.45 }),
    k.fill(k.union([7.4, 9.65, 11.9, 14.15, 16.4].map(x => k.disc(x + 0.1, 13.9, 0.5))), 'c3'),
    k.cream(k.ellipse(12, 6.8, 7.4, 2)),
    k.gold(k.union(k.ellipse(8.6, 6.6, 1.7, 0.65, -18), k.ellipse(11.6, 7.4, 1.6, 0.6, 14)), { plate: 'A', ow: 0.4 }),
    k.heart(15.4, 6.4, 3.4, -14, { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
