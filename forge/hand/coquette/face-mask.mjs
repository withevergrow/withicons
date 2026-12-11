// forge/hand/coquette/face-mask.mjs — a pleated blush face mask: a soft rectangle with three curved pleat lines,
// rose ear loops on both sides and a small bow on the left loop; replaces a wallet-like block with one gold loop.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const mask = k.grow(k.inset(k.path('M5.2 8 Q12 5.6 18.8 8 V15.8 Q12 18.8 5.2 15.8 Z'), 1.1), 1.1)
  return paint([[
    k.rose(k.union(k.tube('M6 8.6 C1.6 8.4 1.6 15.4 6 15.2', 1.5), k.tube('M18 8.6 C22.4 8.4 22.4 15.4 18 15.2', 1.5)), { plate: 'K', ow: 0.4 }),
    k.body(mask),
    k.ink('M6.8 10 Q12 8.4 17.2 10 M6.8 12.2 Q12 10.9 17.2 12.2 M6.8 14.4 Q12 13.4 17.2 14.4', 0.85),
    k.bow(3.4, 8.6, 0.48, -18),
  ]].flat(Infinity).filter(Boolean))
}
