// forge/hand/coquette/rat.mjs — a blush rat in side view: round rose ears, a pointed snout with a red nose, whiskers and a long curling tail
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.tube('M5.4 17.6 C1.6 17.4 0.9 13 3 11 C4.8 9.4 6 7.8 4.6 6 C3.8 5 2.6 5 1.8 5.6', 1.7), { plate: 'K' }),
    k.rose(k.union(k.pill(6.4, 17, 11, 20.4), k.pill(14.6, 17, 18.8, 20.4)), { plate: 'K' }),
    k.rose(k.disc(17.4, 8, 2.4), { plate: 'K' }),
    k.body(k.path('M3.8 15.6 C3.6 10.6 7.4 7.4 12 7.4 C15.6 7.4 18 9 19.8 11.4 C21 13 22.4 14 22.4 15.6 C22.4 17.4 20.8 18.6 18.8 18.8 H7 C5 18.8 3.9 17.6 3.8 15.6 Z')),
    k.body(k.disc(13.8, 8.4, 3.4)),
    k.rose(k.disc(13.8, 8.5, 2), { plate: 'K', ow: 0.4 }),
    k.ink('M8.6 18.4 C6.4 16.8 6.8 13.2 9.4 12.4', 0.75),
    k.ink(k.disc(18.4, 12.5, 0.85), 0),
    k.ink('M18.8 15.4 L15.8 14.9 M18.8 16.3 L16 17.1', 0.55),
    k.satin(k.disc(22.1, 14.8, 1.1), { plate: 'K', ow: 0.4 }),
  ].flat(Infinity).filter(Boolean))
}
