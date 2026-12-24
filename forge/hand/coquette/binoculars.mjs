// forge/hand/coquette/binoculars.mjs: binoculars from the front: gold bridge, two blush barrels, big rose lenses in gold rims
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  const barrel = k.poly([[5, 5.4], [9.4, 5.4], [11.2, 11.5], [11.2, 17], [2.4, 17], [2.6, 11.5]], 1.2)
  return [
    k.gold(k.rr(9, 8.8, 15, 12.6, 1), { plate: 'K' }),
    k.rose(both(k.rr(4.6, 2.8, 9.6, 6.8, 1.3))),
    k.body(barrel), k.body(k.mirrorX(barrel, 12)),
    k.gold(k.disc(6.8, 16.6, 4.7), { plate: 'K' }), k.gold(k.disc(17.2, 16.6, 4.7), { plate: 'K' }),
    k.rose(k.disc(6.8, 16.6, 3.2), { ow: 0.45 }), k.rose(k.disc(17.2, 16.6, 3.2), { ow: 0.45 }),
    k.bow(12, 8.6, 0.55),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
