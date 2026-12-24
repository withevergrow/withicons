// forge/hand/coquette/dumbbell.mjs: a satin dumbbell: stacked blush and rose plates on a gold bar with a bow at the grip
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  return [
    k.gold(k.pill(1.2, 10.7, 22.8, 13.3), { plate: 'K' }),
    k.rose(both(k.rr(2.9, 7.4, 6.2, 16.6, 1.4)), { plate: 'K' }),
    k.body(both(k.rr(5.3, 4.4, 9, 19.6, 1.7))),
    k.bow(12, 11.6, 0.62),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
