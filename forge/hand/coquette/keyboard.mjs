// forge/hand/coquette/keyboard.mjs: a blush keyboard with three staggered rows of cream key caps, a rose space bar and wide end keys
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const key = (x, y, w = 2.5) => k.rr(x, y, x + w, y + 2.5, 0.7)
  return paint([
    k.body(k.rr(0.9, 4.6, 23.1, 19.4, 2.8)),
    k.cream(k.union([3.2, 6.6, 10, 13.4, 16.8].map((x, i) => key(x, 6.8, i === 4 ? 4 : 2.5)), [3.2, 7.8, 11.2, 14.6, 18.2].map((x, i) => key(x, 10.5, i ? 2.5 : 3.7)), key(3.2, 14.2), key(18.2, 14.2)), { ow: 0.4 }),
    k.rose(k.rr(6.6, 14.2, 17.3, 16.7, 0.8), { plate: 'A', ow: 0.4 }),
  ].flat(Infinity).filter(Boolean))
}
