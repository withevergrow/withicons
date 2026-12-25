// forge/hand/coquette/signal.mjs — the signal-high bars with every one lit, blush through rose to a full ribbon-red bar
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(2.4, 16.4, 6, 21.4, 1.1)),
    k.body(k.rr(7.6, 12.6, 11.2, 21.4, 1.1)),
    k.rose(k.rr(12.8, 8, 16.4, 21.4, 1.1), { plate: 'K' }),
    k.satin(k.rr(18, 3, 21.6, 21.4, 1.1), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
