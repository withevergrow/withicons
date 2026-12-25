// forge/hand/coquette/skip-forward.mjs: a plump satin triangle and a stout rose bar
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.pill(17.2, 4, 21.4, 20), { plate: 'A' }),
    k.body(k.poly([[2.2, 2.6], [2.2, 21.4], [16.8, 12]], 1.8)),
  ].flat(Infinity).filter(Boolean))
}
