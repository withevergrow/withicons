// forge/hand/coquette/gift-stack.mjs — three presents piled a little askew, each its own colour and ribbon, the bow on top
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(2.4, 14, 21, 22, 1.4)),
    k.satin(k.rect(9.6, 14, 12.4, 22), { plate: 'K', ow: 0.5 }),
    k.cream(k.rr(4.8, 8.4, 19, 14.6, 1.3)),
    k.gold(k.rect(12.4, 8.4, 14.8, 14.6), { plate: 'K', ow: 0.5 }),
    k.rose(k.rr(6.6, 4.4, 15.6, 9, 1.1), { plate: 'A' }),
    k.satin(k.rect(10.1, 4.4, 12.1, 9), { plate: 'A', ow: 0.45 }),
    k.bow(11.1, 3.9, 0.74, 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
