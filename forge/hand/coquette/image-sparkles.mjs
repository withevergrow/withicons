// forge/hand/coquette/image-sparkles.mjs — a framed landscape with one big gold sparkle and a red one; the old sun shrank to a speck
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base, twinkle } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.image(k, 2, 4.4, 20.6, 21, false),
    { ...twinkle(k, 18.6, 5.6, 4.9), plate: 'S' }, { ...twinkle(k, 9.2, 10.4, 2.5, 'red'), plate: 'S' },
  ].flat(Infinity).filter(Boolean))
}
