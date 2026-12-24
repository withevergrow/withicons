// forge/hand/coquette/hard-drive.mjs — a drive box: rose lid, blush front with a slot and two pearl lights
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.poly([[5.6, 3.6], [18.4, 3.6], [22, 14.6], [2, 14.6]], 1.6), { plate: 'K' }),
    k.body(k.rr(2, 11.2, 22, 20.4, 2.4)),
    k.fill(k.tube('M6 15.8 H12', 1.5), 'c2', { plate: 'A' }),
    k.pearl(15.6, 15.8, 1.15, { plate: 'A' }), k.heart(18.8, 15.9, 3, 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
