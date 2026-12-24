// forge/hand/coquette/sprout.mjs — two full satin leaves on a stem, growing from a rose mound
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M12 19 V11.6', 2.4)),
    k.body(k.path('M12.4 14.2 C6.4 14.8 2.4 11.4 2 5.4 C8.6 5.2 12.4 8.4 12.4 14.2 Z')), k.ink('M5 7.8 C7.4 8.8 9.4 10.4 10.8 12.6', 0.85),
    k.body(k.path('M11.6 11.4 C11.4 5.4 15.4 1.8 22 1.8 C22 8.2 18 12 11.6 11.4 Z')), k.ink('M19 4.6 C16.4 5.6 14.4 7.4 13.2 9.8', 0.85),
    k.rose(k.path('M4.4 21.8 C5 18.6 8.2 17 12 17 C15.8 17 19 18.6 19.6 21.8 Z')),
    k.bow(12, 15.9, 0.55, 0),
  ].flat(Infinity).filter(Boolean))
}
