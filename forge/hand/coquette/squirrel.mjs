// forge/hand/coquette/squirrel.mjs — a blush squirrel sitting up with a great curled rose tail, holding a gold acorn
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.path('M10.8 21.8 C4.8 22.2 1.4 18.8 1.6 14.2 C1.8 10.8 4.2 9.4 3.4 6.4 C2.8 3.8 5 1.6 7.8 1.8 C11.4 2 13 5.2 12 8.6 C11.2 11.2 10.4 12.6 11.4 15.6 Z'), { plate: 'K' }),
    k.ink('M7.6 5.2 C9.2 6 8.6 8.2 7.6 10 C6.4 12.2 6.4 14.6 7.6 16.8', 0.75),
    k.body(k.poly([[13.2, 6.4], [13, 1.8], [17, 5]], 0.5)),
    k.body(k.path('M12.6 7.4 C13 5.2 15 4 17 4.4 C19.2 4.8 20 6.4 21.6 7.8 C22.8 8.8 22.2 10.6 20.6 10.8 C19.4 11 18.6 11.4 18.4 12.4 C18.2 13.6 19.2 15 19 17 C18.8 18.4 18.4 19 18.6 19.8 H19.4 C20.6 19.8 21 20.4 21 21 C21 21.6 20.6 21.9 20 21.9 H11 C9 20.6 8.6 17.4 10 14.6 C11 12.6 13 11.6 12.8 9.8 C12.7 9 12.4 8.4 12.6 7.4 Z')),
    k.ink('M12 20.2 C11 17.4 12.8 15 15.2 15.6 C17 16 17.4 18.2 16.2 19.8', 0.8),
    k.gold(k.path('M17.9 14.2 H23 C23.2 16.8 22 18.4 20.45 19.3 C18.9 18.4 17.7 16.8 17.9 14.2 Z'), { plate: 'K' }),
    k.satin(k.union(k.seg(20.45, 13, 20.45, 11.7, 1.3), k.path('M17.2 14.8 C17.2 12.8 18.6 12.2 20.45 12.2 C22.3 12.2 23.7 12.8 23.7 14.8 Z')), { plate: 'K' }),
    k.body(k.tube('M14.8 13.6 C15.6 15.6 16.8 16.4 18.8 16.2', 1.9)),
    k.ink(k.disc(17.6, 7.3, 0.8), 0),
    k.satin(k.disc(21.8, 8.6, 0.85), { plate: 'K', ow: 0.35 }),
  ].flat(Infinity).filter(Boolean))
}
