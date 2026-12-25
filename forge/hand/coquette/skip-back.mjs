// forge/hand/coquette/skip-back.mjs: a plump satin triangle and a stout rose bar, the mirror of skip-forward
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.pill(2.6, 4, 6.8, 20), { plate: 'A' }),
    k.body(k.poly([[21.8, 2.6], [21.8, 21.4], [7.2, 12]], 1.8)),
  ].flat(Infinity).filter(Boolean))
}
