// forge/hand/coquette/briefcase-business.mjs: a satin briefcase: gold handle, folded flap, gold clasp with a heart
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const b = k.rr(2.3, 7, 21.7, 20.4, 2.6)
  return [
    k.gold(k.tube('M8.4 8 V6 A1.9 1.9 0 0 1 10.3 4.1 H13.7 A1.9 1.9 0 0 1 15.6 6 V8', 2)),
    k.body(b),
    k.rose(k.inter(b, k.path('M0 0 H24 V11.4 C19 14 15.6 14.6 12 14.6 C8.4 14.6 5 14 0 11.4 Z')), { plate: 'K' }),
    k.gold(k.rr(9.5, 12.2, 14.5, 17, 1.3), { plate: 'S' }), k.heart(12, 14.7, 2.8, 0, { plate: 'S' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
