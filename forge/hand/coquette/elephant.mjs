// forge/hand/coquette/elephant.mjs — a blush elephant in side view with a big rose ear, a curled-up trunk, cream tusk and toes, and a red bow on its tail
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.ink('M3 10.4 C1.6 11.6 1.5 13.4 1.8 15', 0.95),
    k.rose(k.union(k.rr(6.8, 13, 10.4, 20.6, 1.1), k.rr(12.8, 13, 16.2, 20.6, 1.1)), { plate: 'K' }),
    k.body(k.union(k.path('M2.4 12.4 C2.4 7.6 5.8 5.4 10 5.6 C12 3.6 14.4 3 16.4 3.4 C19.4 4 20.6 6.4 20.4 9.2 L16 14.6 L14.8 15.8 H2.4 Z'), k.rr(2.4, 11.8, 6.9, 21.4, 1.3), k.rr(10, 11.8, 14.5, 21.4, 1.3), k.tube('M18.8 8.6 C19.4 12 18.6 15 19.4 17.4 C20 19.2 22.4 18.8 22.3 16.6', 2.8))),
    k.rose(k.path('M14.6 5.4 C17 6.6 16.6 10 15.6 12 C14.6 14.2 12.6 15 10.8 13.8 C8.4 12.2 8 8.8 9.8 6.8 C11 5.4 13 4.8 14.6 5.4 Z'), { plate: 'K' }),
    k.ink(k.disc(18.2, 7.6, 0.75), 0),
    k.cream(k.tube('M17 11.6 C17.2 13.6 18.4 14.8 20.4 14.4', 1.6)),
    k.cream(k.union(...[3.7, 5.6, 11.3, 13.2].map(x => k.disc(x, 20.5, 0.75))), { ow: 0.3 }),
    k.bow(1.9, 15.4, 0.36, 0),
  ].flat(Infinity).filter(Boolean))
}
