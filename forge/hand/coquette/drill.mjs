// forge/hand/coquette/drill.mjs — a pistol-grip power drill facing right: blush motor body, rose chuck, a thin gold bit,
// a blush grip with a rose trigger and a rose battery foot, a small red heart on the housing; separate, clear parts.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.gold(k.seg(18.6, 8.2, 22, 8.2, 1.1), { plate: 'A', ow: 0.3 }),
    k.rose(k.rr(16.2, 6.2, 19, 10.2, [0.6, 1.2, 1.2, 0.6]), { plate: 'A', ow: 0.5 }),
    k.body(k.poly([[8.4, 10], [12.8, 10], [12, 17.6], [8.4, 17.6]], 0.8)),
    k.rose(k.rr(5.6, 17, 14.6, 21, 1.3), { plate: 'K' }),
    k.rose(k.rr(12.6, 11.4, 14.4, 13.8, 0.8), { plate: 'K', ow: 0.4 }),
    k.body(k.rr(3, 4.6, 16.6, 11.8, [3.2, 1.2, 1.2, 3.2])),
    k.heart(8.2, 8.4, 3.2, 0, { plate: 'K' }),
  ]].flat(Infinity).filter(Boolean))
}
