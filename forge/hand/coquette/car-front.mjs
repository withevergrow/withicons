// forge/hand/coquette/car-front.mjs: a little car face on: cream windscreen, gold headlamps, a heart on the grille
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.rose(k.union(k.rr(3.4, 16, 7.6, 21.4, 1.3), k.rr(16.4, 16, 20.6, 21.4, 1.3))),
    k.rose(k.union(k.ellipse(3, 9.6, 1.7, 1.25), k.ellipse(21, 9.6, 1.7, 1.25))),
    k.body(k.path('M4.4 12.4 L6.6 5.6 C7 4 8 3.2 9.6 3.2 H14.4 C16 3.2 17 4 17.4 5.6 L19.6 12.4 Z')),
    k.cream(k.poly([[8.4, 5.2], [15.6, 5.2], [17.4, 11], [6.6, 11]], 0.9), { ow: 0.5 }),
    k.body(k.rr(2, 10, 22, 18.6, 3.2)),
    k.gold(k.disc(5.6, 13.8, 1.9), { plate: 'K' }), k.gold(k.disc(18.4, 13.8, 1.9), { plate: 'K' }),
    k.rose(k.rr(8.8, 11.8, 15.2, 15.6, 1.3), { ow: 0.45 }), k.heart(12, 13.8, 2.8, 0, { plate: 'A' }),
    k.cream(k.pill(3, 16.6, 21, 18.9), { ow: 0.5 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
