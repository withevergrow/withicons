// forge/hand/coquette/replace.mjs — a cream tile handing over to a blush heart tile along one red arrow; the old one was seven loose crumbs
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.cream(k.rr(2.2, 2.6, 12.8, 13.2, 2.4)),
    k.satin(k.tube('M15.4 4.8 H16 A2.6 2.6 0 0 1 18.6 7.4 V9 M15.9 6.9 L18.6 9.6 L21.3 6.9', 2.1), { plate: 'A' }),
    k.body(k.rr(9.4, 11, 21.6, 22, 2.6)),
    k.heart(15.5, 16.6, 6, 0, { plate: 'K', ow: 0.55 }),
  ].flat(Infinity).filter(Boolean))
}
