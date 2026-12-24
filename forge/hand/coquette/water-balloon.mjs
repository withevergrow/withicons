// forge/hand/coquette/water-balloon.mjs: a plump blush balloon half full of rose water, tied off with a satin knot, drops flying
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const b = k.path('M12 5.4 C14.8 7 20.2 9 20.2 14.2 A8.2 7.8 0 0 1 3.8 14.2 C3.8 9 9.2 7 12 5.4 Z')
  return [
    k.satin(k.poly([[12, 6.4], [8.8, 2.4], [12, 3.3], [15.2, 2.4]], 0.35)),
    k.body(b), k.rose(k.inter(k.inset(b, 0.65), k.path('M2 14.2 Q4.5 12.4 7 14 T12 14 T17 14 T22 14 V24 H2 Z')), { ow: 0 }),
    k.fill(k.union(k.disc(9.2, 17.4, 0.85), k.disc(12, 19, 0.6)), 'edge', { plate: 'A' }),
    k.satin(k.tube('M10.6 6 H13.4', 1.7), { plate: 'K', ow: 0.45 }),
    k.rose(k.union(k.path('M4.2 4.4 C5.4 6 5.9 6.7 5.9 7.5 A1.7 1.7 0 0 1 2.5 7.5 C2.5 6.7 3 6 4.2 4.4 Z'), k.path('M20 3.4 C21 4.8 21.5 5.5 21.5 6.2 A1.5 1.5 0 0 1 18.5 6.2 C18.5 5.5 19 4.8 20 3.4 Z')), { ow: 0.45 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
