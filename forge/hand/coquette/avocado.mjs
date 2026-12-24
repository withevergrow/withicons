// forge/hand/coquette/avocado.mjs — a halved avocado: rose skin, blush flesh glowing to cream round a polished gold pit
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const o = k.path('M12 1.8 C14.9 1.8 16.2 4.4 17 7.4 C17.7 10 20.2 11.8 20.2 15.2 C20.2 19.4 16.6 22.2 12 22.2 C7.4 22.2 3.8 19.4 3.8 15.2 C3.8 11.8 6.3 10 7 7.4 C7.8 4.4 9.1 1.8 12 1.8 Z')
  return paint([
    k.rose(o, { plate: 'K' }),
    k.cream(k.inset(o, 1.75), { ow: 0.45 }),
    k.gold(k.disc(12, 15, 3.7)),
  ].flat(Infinity).filter(Boolean))
}
