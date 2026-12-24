// forge/hand/coquette/signal-high.mjs — three lit blush-to-rose signal bars and a fourth, empty one in cream
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(2.4, 16.4, 6, 21.4, 1.1)),
    k.body(k.rr(7.6, 12.6, 11.2, 21.4, 1.1)),
    k.rose(k.rr(12.8, 8, 16.4, 21.4, 1.1), { plate: 'K' }),
    k.cream(k.rr(18, 3, 21.6, 21.4, 1.1)),
  ].flat(Infinity).filter(Boolean))
}
