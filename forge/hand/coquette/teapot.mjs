// forge/hand/coquette/teapot.mjs: a round porcelain teapot: rose spout and lid, gold handle, a heart and a string of pearls
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.gold(k.tube('M17.4 11 C23.2 8.6 23.4 18 17.2 17.6', 2)),
    k.rose(k.path('M7.4 18.4 C3.6 17.8 4.4 12.8 1.4 10.4 L4.6 8.4 C7 9.6 7.4 11.4 9 12.6 Z')),
    k.rose(k.pill(8, 19, 16.4, 21.8), { plate: 'K' }),
    k.body(k.ellipse(12.2, 14.4, 7.2, 6.2)),
    k.rose(k.path('M7.6 9.8 C8.2 6.6 10 5.4 12.2 5.4 C14.4 5.4 16.2 6.6 16.8 9.8 C14.2 11 10.2 11 7.6 9.8 Z'), { plate: 'S' }),
    k.pearls('M7.8 10.1 C10.4 11.3 14 11.3 16.6 10.1', 0.6, { step: 1.5, plate: 'S' }),
    k.gold(k.disc(12.2, 4.2, 1.7), { plate: 'S', ow: 0.5 }),
    k.heart(12.2, 15.6, 5, 0, { plate: 'K' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
