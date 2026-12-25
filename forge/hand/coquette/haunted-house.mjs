// forge/hand/coquette/haunted-house.mjs: a crooked manor: three pointed rose roofs, gold lit windows, a satin door, moon and bat
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  return [
    k.gold(k.cut(k.disc(20, 4.4, 2.8), k.disc(18.6, 3.5, 2.5)), { plate: 'S', ow: 0.45 }),
    k.ink(k.path('M1.6 5.2 C2.8 4 3.8 4.2 4.4 5 L4.8 4.4 L5.2 5 C5.8 4.2 6.8 4 8 5.2 C6.8 5.2 6.4 5.6 6 6.4 C5.4 6 5.2 6.2 4.8 7 C4.4 6.2 4.2 6 3.6 6.4 C3.2 5.6 2.8 5.2 1.6 5.2 Z'), 0, { plate: 'S' }),
    k.body(k.union(k.rect(3.2, 13, 10, 21), k.rect(14, 13, 20.8, 21))),
    k.rose(both(k.poly([[5.8, 8.2], [10.4, 14.2], [1.6, 14.2]], 0.35))),
    k.body(k.rr(8, 8, 16, 21.2, 0.3)), k.rose(k.poly([[12.4, 1.2], [17.4, 9.4], [6.6, 9.4]], 0.35)),
    k.gold(both(k.arch(4.6, 15.4, 7, 18.8)), { ow: 0.42 }), k.gold(k.disc(12, 11.8, 1.5), { ow: 0.42 }),
    k.satin(k.arch(10, 15, 14, 21), { plate: 'K', ow: 0.5 }), k.pearl(13, 18.4, 0.45, { plate: 'K' }),
    k.rose(k.pill(1.8, 20.2, 22.2, 22.4), { plate: 'K' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
