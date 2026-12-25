// forge/hand/coquette/inbox.mjs: a blush letter tray: a cream letter with a red heart stands behind the scooped front
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.poly([[5, 3], [19, 3], [22.4, 13], [22.4, 18], [1.6, 18], [1.6, 13]], 1.6), { plate: 'K' }),
    k.cream(k.rr(5.6, 5.4, 18.4, 18, 1.2), { plate: 'A' }),
    k.heart(12, 9, 4.6, 0, { plate: 'A' }),
    k.body(k.poly([[1.6, 12.4], [7.2, 12.4], [8.8, 15.4], [15.2, 15.4], [16.8, 12.4], [22.4, 12.4], [22.4, 21.4], [1.6, 21.4]], 1.1)),
  ].flat(Infinity).filter(Boolean))
}
