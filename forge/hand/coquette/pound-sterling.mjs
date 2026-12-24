// forge/hand/coquette/pound-sterling.mjs — a clean satin pound with a ribbon-red bar (the old heart broke its curl)
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M17.6 7 C17 4.4 15 3.2 13 3.2 C10.2 3.2 8.6 5.4 8.6 8 C8.6 10 9.4 11.4 9.4 13.8 C9.4 16.8 8.2 18.8 6.2 20.4 H18.2', 3)),
    k.satin(k.tube('M5.4 12.6 H14.6', 2.3), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
