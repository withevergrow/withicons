// forge/hand/coquette/volcano.mjs — a flared blush mountain with a glowing crater, lava running down and bursting up in drops and smoke
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const M = k.poly(parsePath('M7.8 10.6 H16.2 C17 15 19.4 18.4 22.6 21.6 H1.4 C4.6 18.4 7 15 7.8 10.6 Z')[0].pts, 0.7)

export default function render() {
  return paint([
    k.cream(k.union(k.disc(6.6, 4.8, 2.4), k.disc(10, 3.6, 2.6), k.disc(14.2, 3.8, 2.8), k.disc(17.6, 5.2, 2.2), k.disc(12, 6, 3)), { plate: 'A' }),
    k.satin(k.union(k.path('M8.6 11 C8.6 9.2 7.4 8.4 7.6 6.6 C9 6.8 9.8 7.6 10.2 8.4 C10.4 6.6 11 5.2 12.2 4 C13 5.4 13.6 6.8 13.8 8.4 C14.4 7.6 15 7 16.4 6.8 C16.6 8.6 15.4 9.2 15.4 11 Z'), k.disc(4.8, 9.2, 1), k.disc(19.2, 9.2, 1)), { plate: 'A' }),
    k.body(M),
    k.satin(k.path('M7.6 10.4 H16.4 C16.6 11.6 16.8 12.4 17 13.4 C17.2 14.8 15.4 15 15.2 13.8 C15 12.8 13.8 12.8 13.7 14 L13.6 17.4 C13.5 19 11.3 19 11.2 17.4 L11.1 14.4 C11 13.2 9.8 13.2 9.6 14.4 C9.4 15.8 7 15.6 7.1 14 C7.3 12.8 7.5 11.6 7.6 10.4 Z'), { plate: 'K' }),
    k.gold(k.ellipse(12, 10.4, 4.7, 1.3), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
