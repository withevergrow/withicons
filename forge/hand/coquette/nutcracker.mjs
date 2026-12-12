// forge/hand/coquette/nutcracker.mjs — a tall nutcracker soldier: a rose shako with a gold band, a blush face with a
// wine moustache, a ribbon-red coat with gold buttons and a cream belt, cream legs on rose boots; fewer, larger parts.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.cream(k.union(k.rect(8.8, 16.6, 11.4, 20.4), k.rect(12.6, 16.6, 15.2, 20.4)), { ow: 0.4 }),
    k.rose(k.union(k.rr(8, 19.4, 11.6, 21.8, 0.9), k.rr(12.4, 19.4, 16, 21.8, 0.9)), { plate: 'K', ow: 0.45 }),
    k.satin(k.rr(6.4, 10.6, 17.6, 17.4, [3, 3, 1.2, 1.2]), { plate: 'K' }),
    k.cream(k.rect(6.7, 14.4, 17.3, 15.8), { ow: 0.35 }),
    k.gold(k.rr(11, 14.2, 13, 16, 0.4), { plate: 'K', ow: 0.3 }),
    k.fill(k.union(k.disc(12, 12, 0.55), k.disc(12, 13.4, 0.55)), 'accent'),
    k.body(k.rr(8.6, 6.4, 15.4, 11.8, 2)),
    k.ink('M9.8 9.9 Q10.9 8.7 12 9.5 Q13.1 8.7 14.2 9.9', 0.85),
    k.rose(k.rr(8.2, 1.6, 15.8, 7, [1.6, 1.6, 0.4, 0.4]), { plate: 'K' }),
    k.gold(k.rect(8.2, 5.4, 15.8, 6.8), { plate: 'K', ow: 0.35 }),
  ]].flat(Infinity).filter(Boolean))
}
