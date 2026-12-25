// forge/hand/coquette/whale.mjs — a smiling round blush whale with a grooved cream belly, raised rose flukes and a water spout
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const b = k.path('M1.8 13.6 C1.8 9.4 5.2 7.2 9.4 7.2 C14 7.2 15 11.6 17.4 11.6 C19 11.6 19.3 10 19 8 L21.4 7.8 C22.4 14.8 18 21 10.6 21 C5.2 21 1.8 18.2 1.8 13.6 Z')
  return paint([
    k.rose(k.union(k.tube('M9 5.6 C9.2 3.8 7.8 2.2 5.8 2.8', 1.6), k.tube('M9 5.6 C8.8 3.8 10.2 2.2 12.2 2.8', 1.6)), { plate: 'S' }),
    k.body(k.union(b, k.path('M20.2 9.8 C17.4 9.8 15 7.8 14.8 4.6 C17 4 19.2 4.8 20.2 6.6 C20.8 4.8 22 3.8 23.4 3.8 C23.8 6.4 22.8 9 20.2 9.8 Z'))),
    k.cream(k.inter(b, k.path('M0 14.8 C5 17.6 12 17.8 17.6 13.6 L24 20 L12 24 H0 Z')), { detail: k.inter(k.tube('M5.4 17.6 L6.4 21 M9.2 18 L9.8 21.6 M13 17.4 L13.8 21', 0.65), k.inter(b, k.path('M0 16.4 C5 18.6 12 18.8 17.6 15 L24 20 L12 24 H0 Z'))) }),
    k.ink(k.disc(6, 12.4, 0.85), 0),
  ].flat(Infinity).filter(Boolean))
}
