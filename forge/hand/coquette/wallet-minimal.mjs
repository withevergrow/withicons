// forge/hand/coquette/wallet-minimal.mjs — a slim blush bifold: fine stitching along the edge, a rose strap and one gold snap
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(2.4, 4.8, 21, 19.6, 2.8)),
    k.ink('M5.2 7.6 H7 M8.8 7.6 H10.6 M12.4 7.6 H14.2 M16 7.6 H17.8 M5.2 16.8 H7 M8.8 16.8 H10.6 M12.4 16.8 H14.2 M16 16.8 H17.8', 0.6),
    k.rose(k.rr(13.6, 9.5, 22.4, 14.9, [2.7, 1.2, 1.2, 2.7])),
    k.gold(k.disc(16.8, 12.2, 1.35)),
  ].flat(Infinity).filter(Boolean))
}
