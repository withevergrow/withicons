// forge/hand/coquette/unlink.mjs: two satin chain links pulled apart along the diagonal, two ribbon-red ticks flying from the break
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const link = (x, y) => k.tube(rotP([[x - 2.5, y - 2.5], [x + 2.5, y - 2.5], ...k.circlePts(x + 2.5, y, 2.5, -90, 90), [x - 2.5, y + 2.5], ...k.circlePts(x - 2.5, y, 2.5, 90, 270)], -45, x, y), 2.4, true)
  return paint([
    k.body(link(6.9, 17.1)),
    k.rose(link(17.1, 6.9), { plate: 'K' }),
    k.satin(k.tube('M5 5 L8 8 M16 16 L19 19', 2.3), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
