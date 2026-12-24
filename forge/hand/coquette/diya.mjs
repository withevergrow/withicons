// forge/hand/coquette/diya.mjs: a clay lamp: blush bowl strung with pearls, gold foot and rim of oil, a two-tone flame
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.gold(k.path('M12 1.8 C14.4 4.6 16 6.6 15.8 9 A3.8 3.8 0 0 1 8.2 9 C8 6.6 9.6 4.6 12 1.8 Z')),
    k.satin(k.path('M12 5.6 C13.2 7 14 8.2 13.9 9.4 A1.9 1.9 0 0 1 10.1 9.4 C10 8.2 10.8 7 12 5.6 Z'), { plate: 'A', ow: 0.4 }),
    k.gold(k.pill(7.6, 19, 16.4, 21.8), { plate: 'K' }),
    k.body(k.path('M1.8 12.4 C5 14.2 19 14.2 22.2 12.4 C21.8 17.4 17.8 20.6 12 20.6 C6.2 20.6 2.2 17.4 1.8 12.4 Z')),
    k.rose(k.ellipse(12, 12.9, 10.4, 1.8), { plate: 'K' }),
    k.pearls('M5.4 16.2 C8.6 18 15.4 18 18.6 16.2', 0.85, { step: 2.2, plate: 'K' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
