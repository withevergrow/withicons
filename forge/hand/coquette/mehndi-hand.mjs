// forge/hand/coquette/mehndi-hand.mjs — an open blush hand with five clearly parted fingers, rose henna fingertips,
// one rose mehndi flower on the palm and a gold bangle at the wrist; replaces the lumpy fist with a smudge of dots.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const FING = [[6, 8.4, 5.2], [9.1, 11.5, 3], [12.2, 14.6, 3.8], [15.3, 17.7, 6]]
export default function render() {
  const fingers = FING.map(([x0, x1, y]) => k.pill(x0, y, x1, 13))
  const hand = k.union(fingers, k.rr(6, 10.6, 17.7, 19.4, [1, 1, 4.2, 4.2]), k.rect(8.2, 17, 15.6, 22.4), k.tube('M8.8 16.6 L4 11.2', 2.6))
  const tips = k.inter(hand, k.union(FING.map(([x0, x1, y]) => k.rect(x0 - 0.5, 0, x1 + 0.5, y + 2.6)), k.disc(4, 11.2, 2)))
  const cx = 12, cy = 14.4
  const petals = k.union([0, 72, 144, 216, 288].map(a => k.disc(cx + 1.6 * Math.cos((a - 90) * Math.PI / 180), cy + 1.6 * Math.sin((a - 90) * Math.PI / 180), 1.05)))
  return paint([[
    k.body(hand),
    k.fill(k.inset(tips, 0.5), 'c2', { op: 0.9 }),
    k.rose(petals, { plate: 'A', ow: 0.4 }),
    k.satin(k.disc(cx, cy, 0.85), { plate: 'A', ow: 0.35 }),
    k.gold(k.pill(7.6, 19.6, 16.2, 21.2), { plate: 'K', ow: 0.4 }),
  ]].flat(Infinity).filter(Boolean))
}
