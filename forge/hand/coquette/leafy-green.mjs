// forge/hand/coquette/leafy-green.mjs — a fresh head of leafy greens: ruffled rose and blush leaves with cream veins gathered into a cream stalk
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const leaf = (...ds) => k.union(ds.map(([x, y, r]) => k.disc(x, y, r)))
  const L = [[4.6, 6.8, 2.5], [2.9, 10.2, 2.1], [7.4, 9.6, 3], [4.6, 13.4, 2.6], [8, 13.6, 3], [7.2, 17, 2.2], [10, 17, 2]]
  return paint([
    k.rose(leaf([12, 4.2, 2.8], [8.8, 5.8, 2.6], [15.2, 5.8, 2.6], [12, 8.4, 4], [8.8, 9.4, 2.6], [15.2, 9.4, 2.6], [12, 12, 4]), { plate: 'K' }),
    k.body(leaf(...L)), k.body(leaf(...L.map(([x, y, r]) => [24 - x, y, r]))),
    k.cream(k.path('M9 21.4 C9.4 18.8 11 16.8 11.35 8.4 C11.4 7.4 12.6 7.4 12.65 8.4 C13 16.8 14.6 18.8 15 21.4 C13.6 22.6 10.4 22.6 9 21.4 Z')),
    k.ink('M9 17.6 C8.4 14.4 7 11.6 5 9.6 M7.3 13 L4.9 13.2 M15 17.6 C15.6 14.4 17 11.6 19 9.6 M16.7 13 L19.1 13.2', 0.75),
  ].flat(Infinity).filter(Boolean))
}
