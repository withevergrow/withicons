// forge/hand/coquette/volume-off.mjs: the satin loudspeaker, silenced by a bold ribbon-red cross
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.rr(1.8, 7.8, 7.6, 16.2, 1.6), { plate: 'K' }),
    k.body(k.poly([[5.4, 8.2], [13.4, 1.8], [13.4, 22.2], [5.4, 15.8]], 1.3)),
    k.satin(k.tube('M16.4 9.2 L21.6 14.8 M21.6 9.2 L16.4 14.8', 2.5), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
