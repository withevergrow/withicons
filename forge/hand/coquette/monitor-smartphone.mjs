// forge/hand/coquette/monitor-smartphone.mjs — a blush monitor with a cream screen on a short rose stand, and a rose
// phone with a cream screen standing in front of its right edge (clear of the stand), a small bow on the monitor.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const phone = k.rr(14.4, 8.2, 21.6, 21.2, 1.7)
  return paint([[
    k.rose(k.union(k.rect(7.8, 14.6, 10.2, 18.6), k.pill(4.8, 17.8, 13.2, 19.6)), { plate: 'K', ow: 0.45 }),
    k.body(k.moat(k.rr(2, 3.4, 18, 15.4, 2), phone, 0.8)),
    k.cream(k.moat(k.rr(3.8, 5.2, 16.2, 13.4, 0.8), phone, 1.6), { ow: 0.4 }),
    k.rose(phone, { plate: 'S' }),
    k.cream(k.rr(15.8, 10.2, 20.2, 18.4, 0.6), { plate: 'S', ow: 0.35 }),
    k.fill(k.pill(17, 19.2, 19, 20), 'c4', { plate: 'S' }),
    k.bow(3.2, 4.2, 0.48, -20),
  ]].flat(Infinity).filter(Boolean))
}
