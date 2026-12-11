// forge/hand/coquette/toaster.mjs — a tall rounded blush toaster with two dark slots and two golden toast slices popping out, a rose lever on the side, a pearl dial and rose feet, a small bow at the top corner; replaces a squat drawing that read as a bag or a radio.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const toast = (x0, x1) => k.rr(x0, 3.6, x1, 12, [2.2, 2.2, 0.4, 0.4])
export default function render() {
  return paint([[
    k.rose(k.union(k.rr(4.8, 19, 7.6, 21.4, 0.8), k.rr(16.4, 19, 19.2, 21.4, 0.8)), { plate: 'K', ow: 0.45 }),
    k.gold(toast(5.8, 10.8), { plate: 'A' }),
    k.cream(k.inset(toast(5.8, 10.8), 0.9), { plate: 'A', ow: 0 }),
    k.gold(toast(13.2, 18.2), { plate: 'A' }),
    k.cream(k.inset(toast(13.2, 18.2), 0.9), { plate: 'A', ow: 0 }),
    k.rose(k.rr(19.6, 12.6, 22.4, 14.4, 0.9), { plate: 'K', ow: 0.4 }),
    k.body(k.rr(2.6, 9.6, 20.6, 20, 3.4)),
    k.fill(k.pill(5.2, 10.8, 11.4, 12), 'ink'),
    k.fill(k.pill(12.6, 10.8, 18.8, 12), 'ink'),
    k.ink('M5.4 17.6 H13', 0.6),
    k.pearl(16.4, 16, 1.4, { plate: 'K' }),
    k.bow(19.6, 9.8, 0.4, 15),
  ]].flat(Infinity).filter(Boolean))
}
