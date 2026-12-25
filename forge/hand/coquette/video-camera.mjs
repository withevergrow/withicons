// forge/hand/coquette/video-camera.mjs: a full-size blush camera body, rose lens hood, a red heart on its side and a pearl record lamp
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.poly([[14.6, 10], [23, 4.8], [23, 19.2], [14.6, 14]], 1.3), { plate: 'A' }),
    k.body(k.rr(1.2, 4.8, 17, 19.2, 2.8)),
    k.heart(9.4, 12.6, 6.6, 0, { plate: 'K' }),
    k.pearl(4.2, 7.8, 0.95, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
