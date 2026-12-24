// forge/hand/coquette/volume.mjs: a full-size satin loudspeaker with a rose magnet block and two ribbon-red sound waves
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.rr(1.8, 7.8, 7.6, 16.2, 1.6), { plate: 'K' }),
    k.body(k.poly([[5.4, 8.2], [13.4, 1.8], [13.4, 22.2], [5.4, 15.8]], 1.3)),
    k.satin(k.tube('M16 8.6 A5 5 0 0 1 16 15.4', 2.3), { plate: 'A' }),
    k.satin(k.tube('M18.6 5.2 A9.6 9.6 0 0 1 18.6 18.8', 2.3), { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
