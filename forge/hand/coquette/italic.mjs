// forge/hand/coquette/italic.mjs: a slanted satin I with a small bow tied on its stem
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.tube('M10 4 H19.4 M4.6 20 H14 M14.8 4 L9.2 20', 3.2), { plate: 'A' }),
    k.bow(12, 12.2, 0.62, 12),
  ].flat(Infinity).filter(Boolean))
}
