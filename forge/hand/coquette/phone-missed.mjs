// forge/hand/coquette/phone-missed.mjs — the family handset with a bouncing ribbon-red arrow that has room to read
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const PHONE = 'M3 5 A2 2 0 0 1 5 3 H8 A1.5 1.5 0 0 1 9.5 4.5 V6 C9.5 7.25 8.5 7.25 8.5 8.5 A7 7 0 0 0 15.5 15.5 C16.75 15.5 16.75 14.5 18 14.5 H19.5 A1.5 1.5 0 0 1 21 16 V19 A2 2 0 0 1 19 21 A16 16 0 0 1 3 5 Z', S = 0.86

export default function render() {
  return paint([
    k.body(k.grow(k.path(`M${parsePath(PHONE)[0].pts.map(([x, y]) => `${(2.2 + (x - 3) * S).toFixed(3)} ${(21.8 + (y - 21) * S).toFixed(3)}`).join(' L')} Z`), 0.8)),
    k.satin(k.tube('M22 3 L16.6 8.4 L11.6 3.4 M11.6 9 V3 H17.6', 2), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
