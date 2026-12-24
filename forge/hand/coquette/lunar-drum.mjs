// forge/hand/coquette/lunar-drum.mjs: a red festival drum with gold studs and a heart on its cream skin, one stick raised
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const b = k.path('M3.2 12 C1.8 15 2 18 4 20 C8 22.8 16 22.8 20 20 C22 18 22.2 15 20.8 12 Z')
  return [
    k.satin(b, { plate: 'K' }),
    k.gold(k.union([[4.6, 15.4], [8.2, 17], [12, 17.6], [15.8, 17], [19.4, 15.4]].map(p => k.disc(...p, 0.95))), { plate: 'S', ow: 0.35 }),
    k.rose(k.ellipse(12, 12, 9.2, 3.7), { plate: 'K' }), k.cream(k.ellipse(12, 11.6, 7.7, 2.7), { ow: 0.5 }),
    k.gold(k.seg(4, 2.6, 9, 9.6, 1.6), { plate: 'K', ow: 0.42 }), k.satin(k.disc(9.3, 10.2, 1.7), { plate: 'K', ow: 0.45 }),
    k.gold(k.seg(20.6, 2.4, 15.2, 6.6, 1.6), { ow: 0.42 }), k.satin(k.disc(14.6, 7.2, 1.7), { plate: 'A', ow: 0.45 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
