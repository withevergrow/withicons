// forge/hand/coquette/egg.mjs — a cream egg sitting in a blush egg cup, so it can only be an egg
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.cream(k.path('M12 1.6 C15.6 1.6 18.4 6.8 18.4 11.2 A6.4 6.4 0 0 1 5.6 11.2 C5.6 6.8 8.4 1.6 12 1.6 Z')),
    k.rose(k.rr(7.6, 19.2, 16.4, 22.4, 1.4), { plate: 'K' }),
    k.lace('M4.8 13 H19.2', 0.8, { eyelets: false }),
    k.body(k.path('M4 12.2 A1.2 1.2 0 0 1 5.2 11 H18.8 A1.2 1.2 0 0 1 20 12.2 C20 16.6 16.8 19.9 12 19.9 C7.2 19.9 4 16.6 4 12.2 Z')),
    k.heart(12, 15.2, 5, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
