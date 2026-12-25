// forge/hand/coquette/wallet.mjs: a plump blush wallet with a cream banknote peeking out, a rose strap across the side and a pearl snap
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.cream(k.rr(4.4, 2.6, 17.6, 10, 1.4), { plate: 'A' }),
    k.fill(k.tube('M7 4.9 H12.4', 1.1), 'c2', { plate: 'A' }),
    k.body(k.rr(1.4, 6, 21.4, 21.4, 2.6), { detail: k.tube('M3.6 9.4 H19.2', 0.7) }),
    k.rose(k.rr(14.6, 11.2, 23, 17, 2.9), { plate: 'A' }),
    k.pearl(17.6, 14.1, 1.3, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
