// forge/hand/coquette/cloud-sun-rain.mjs — a whole gold sun behind a blush cloud with three red drops; the old sun was bitten away round the cloud
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.union([135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return k.seg(8 + 5.2 * c, 8 + 5.2 * s, 8 + 6.4 * c, 8 + 6.4 * s, 1.6) })), { ow: 0.42 }),
    k.gold(k.disc(8, 8, 3.9)),
    k.body(k.union(k.disc(8.8, 13, 3.8), k.disc(13.6, 10.6, 5), k.disc(18.4, 13.3, 3.5), k.rect(8.8, 12, 18.4, 16.8))),
    k.satin(k.union([8.8, 13.4, 18].map(x => k.seg(x + 0.6, 19, x - 0.5, 21.4, 1.8))), { ow: 0.42 }),
  ].flat(Infinity).filter(Boolean))
}
