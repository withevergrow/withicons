// forge/hand/coquette/voicemail.mjs — the two tape reels as one looped blush ribbon, a cream hub and a small red heart in each
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.ring(6.2, 11.4, 3.9, 2.4), k.ring(17.8, 11.4, 3.9, 2.4), k.seg(6.2, 15.3, 17.8, 15.3, 2.4))),
    k.cream(k.union(k.disc(6.2, 11.4, 2.75), k.disc(17.8, 11.4, 2.75)), { ow: 0 }),
    k.heart(6.2, 11.5, 3.2, 0, { plate: 'K' }),
    k.heart(17.8, 11.5, 3.2, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
