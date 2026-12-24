// forge/hand/coquette/ice-cream.mjs — a generous dripping scoop on a waffled gold cone, a heart for the cherry
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const cone = k.poly([[6, 12.4], [18, 12.4], [12, 23]], 0.8)

export default function render() {
  return paint([
    k.gold(cone, { plate: 'A', detail: k.inter(k.tube('M8 13 L15.4 19 M12 13 L17 17.2 M16 13 L8.6 19 M12 13 L7 17.2', 0.6), k.inset(cone, 0.4)) }),
    k.body(k.union(k.disc(12, 8.8, 6), k.disc(6.8, 12.2, 1.9), k.disc(10.2, 13.2, 2), k.disc(13.8, 12.8, 1.8), k.disc(17.2, 12.2, 1.9), k.rect(6.6, 9, 17.4, 12.6))),
    k.fill(k.tube('M9.2 8.6 L10 7.6 M13 10.4 L14.2 10.8 M15 7.4 L15.4 8.4', 0.9), 'c3'),
    k.heart(12, 3.2, 5.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
