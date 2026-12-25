// forge/hand/coquette/paw-print.mjs — a plump three-lobed pad with a heart and four full toe beans
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.ellipse(4.2, 11.2, 2.3, 3, -20), k.ellipse(8.9, 5.7, 2.4, 3.3, -6), k.ellipse(15.1, 5.7, 2.4, 3.3, 6), k.ellipse(19.8, 11.2, 2.3, 3, 20)), { plate: 'A' }),
    k.body(k.path('M12 11 C15.2 11 16 13.6 18 15.2 C20.2 17 19.6 21.2 16.4 21.4 C14.6 21.5 13.6 20.6 12 20.6 C10.4 20.6 9.4 21.5 7.6 21.4 C4.4 21.2 3.8 17 6 15.2 C8 13.6 8.8 11 12 11 Z')),
    k.heart(12, 16.2, 5, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
