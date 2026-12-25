// forge/hand/coquette/radio-tower.mjs — a braced mast under a red beacon with gold waves; the old one read as a letter A
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M7.6 3.6 A5.4 5.4 0 0 0 7.6 10.4 M16.4 3.6 A5.4 5.4 0 0 1 16.4 10.4 M4.4 1.9 A9.4 9.4 0 0 0 4.4 12.1 M19.6 1.9 A9.4 9.4 0 0 1 19.6 12.1', 1.7), { plate: 'A', ow: 0.42 }),
    k.rose(k.tube('M10 13.2 H14 M8.4 17.4 H15.6', 1.7), { plate: 'K', ow: 0.42 }),
    k.body(k.tube('M12 7.4 L6.4 21.2 M12 7.4 L17.6 21.2', 2.2), { ow: 0.5 }),
    k.satin(k.disc(12, 7, 2.3), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
