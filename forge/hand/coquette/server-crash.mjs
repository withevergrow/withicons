// forge/hand/coquette/server-crash.mjs — a two-unit blush server stack (heart LED + rose slot on top, pearl LEDs below) with a
// big ribbon-red lightning bolt striking through the lower unit's right end in its own moat; no bow, so the crash reads.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const bolt = k.poly([[17.4, 10.8], [12.9, 17.4], [16, 17.4], [14.6, 23], [21.4, 14.8], [18.2, 14.8], [20.8, 10.8]], 0.45)
  const top = k.rr(2.6, 2.2, 21.4, 10.2, 2.2)
  const low = k.moat(k.rr(2.6, 13.4, 21.4, 21.4, 2.2), bolt, 0.75)
  return paint([
    k.body(top),
    k.body(low),
    k.heart(6.8, 6.3, 3.4, 0, { plate: 'K' }),
    k.fill(k.tube('M10.6 6.2 H17.6', 1.3), 'c2'),
    k.pearl(6.4, 17.4, 0.95, { plate: 'K' }),
    k.pearl(9.6, 17.4, 0.95, { plate: 'K' }),
    k.satin(bolt, { plate: 'S', ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
