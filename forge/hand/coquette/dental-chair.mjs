// forge/hand/coquette/dental-chair.mjs — a side-view reclined dental chair: blush seat, backrest and leg rest in one
// cushion, a rose headrest, a rose pedestal on a base, and a gold overhead lamp arm with a rose lamp; a small bow on
// the headrest. Replaces a drawing that read as a camel.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.union(k.rr(10.2, 14, 12.8, 20, 0.4), k.pill(5.6, 19.2, 17.4, 21.6)), { plate: 'K' }),
    k.body(k.tube('M3.6 18.4 L6.2 13.6 H14 L18 7.6', 3.2)),
    k.rose(k.ellipse(19.3, 5.3, 2.1, 1.35, -56), { plate: 'K', ow: 0.5 }),
    k.gold(k.tube('M15.5 2.4 H8.2 V4', 1.3), { plate: 'A', ow: 0.35 }),
    k.rose(k.path('M5.4 7.4 A2.8 2.8 0 0 1 11 7.4 Z'), { plate: 'A', ow: 0.45 }),
    k.cream(k.ellipse(8.2, 7.7, 1.7, 0.7), { plate: 'A', ow: 0.35 }),
    k.bow(20.6, 3.9, 0.45, 20),
  ]].flat(Infinity).filter(Boolean))
}
