// forge/hand/coquette/regex.mjs — the pattern itself: a ribbon-red dot and star between two blush slashes, /.*/
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const star = (cx, cy, r) => k.union([0, 60, 120].map(a => k.seg(...rotP([[cx, cy - r], [cx, cy + r]], a, cx, cy).flat(), 2)))

export default function render() {
  return paint([
    k.body(k.union(k.seg(2.6, 20.4, 6.2, 3.8, 2.6), k.seg(17.8, 20.4, 21.4, 3.8, 2.6))),
    k.satin(k.disc(8, 17.6, 1.75), { plate: 'A' }),
    k.satin(star(13, 9.6, 3.5), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
