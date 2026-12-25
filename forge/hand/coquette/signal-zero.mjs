// forge/hand/coquette/signal-zero.mjs — four empty cream signal bars on the baseline and a red no-signal cross where the reception would be
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { glyph } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    k.cream(k.rr(2.4, 16.4, 6, 21.4, 1.1)),
    k.cream(k.rr(7.6, 12.6, 11.2, 21.4, 1.1)),
    k.cream(k.rr(12.8, 8, 16.4, 21.4, 1.1)),
    k.cream(k.rr(18, 3, 21.6, 21.4, 1.1)),
    k.satin(glyph(k, 'x', 5.9, 6.5, 3.4, 2.4), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
