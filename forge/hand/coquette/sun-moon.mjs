// forge/hand/coquette/sun-moon.mjs — a gold sun peeking from behind a blush crescent moon
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const S = [9.2, 9.2]

export default function render() {
  return paint([
    k.gold(k.union([-135, -180, -90, -45, 135].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return k.seg(S[0] + 6.1 * c, S[1] + 6.1 * s, S[0] + 7.4 * c, S[1] + 7.4 * s, 2) })), { plate: 'A' }),
    k.gold(k.disc(S[0], S[1], 4.6), { plate: 'K' }),
    k.body(k.grow(k.inset(k.cut(k.disc(14, 14.4, 7.8), k.disc(18.2, 10.4, 6.4)), 0.4), 0.4)),
    k.sparkle(18.6, 10.8, 2.3),
  ].flat(Infinity).filter(Boolean))
}
